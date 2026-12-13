from pathlib import Path
import re


BASE_DIR = Path(__file__).resolve().parent
TARGET_DIR = BASE_DIR / "categories_voca"


def split_top_level_items(array_body: str) -> list[str]:
    """Tách các phần tử cấp 1 bên trong `[ ... ]`, tôn trọng ngoặc và chuỗi có escape."""
    items: list[str] = []
    start: int | None = None
    depth_brace = 0
    depth_bracket = 0
    depth_paren = 0
    quote: str | None = None
    escaped = False

    for i, ch in enumerate(array_body):
        if quote:
            if escaped:
                escaped = False
            elif ch == "\\":
                escaped = True
            elif ch == quote:
                quote = None
            continue

        if ch in ("'", '"', "`"):
            quote = ch
            continue

        if ch == "{":
            depth_brace += 1
        elif ch == "}":
            depth_brace = max(0, depth_brace - 1)
        elif ch == "[":
            depth_bracket += 1
        elif ch == "]":
            depth_bracket = max(0, depth_bracket - 1)
        elif ch == "(":
            depth_paren += 1
        elif ch == ")":
            depth_paren = max(0, depth_paren - 1)
        elif ch == "," and depth_brace == 0 and depth_bracket == 0 and depth_paren == 0:
            if start is not None:
                items.append(array_body[start:i])
                start = None
            continue

        if start is None and not ch.isspace():
            start = i

    if start is not None and array_body[start:].strip():
        items.append(array_body[start:])

    return items


def extract_word_value(item_text: str) -> str:
    """Lấy giá trị `word` trong object `{ word: "..." }` hoặc `{ "word": '...' }`."""
    match = re.search(r"""\bword\s*:\s*(?P<q>["'])(?P<val>(?:\\.|(?!\1).)*)\1""", item_text)
    if not match:
        return ""
    raw_val = match.group("val")
    # Bỏ ký tự thoát phổ biến khi so sánh A-Z
    return re.sub(r"\\(.)", r"\1", raw_val).strip()


def sort_words_arrays_in_js(content: str) -> tuple[str, int]:
    """Tìm tất cả `words: [ ... ]` trong nội dung JS và sort phần tử theo `word` A-Z."""
    pattern = re.compile(r"""(\bwords\s*:\s*\[)""", re.MULTILINE)
    pos = 0
    sorted_count = 0
    result_parts: list[str] = []

    while True:
        match = pattern.search(content, pos)
        if not match:
            result_parts.append(content[pos:])
            break

        open_bracket_idx = match.end() - 1
        result_parts.append(content[pos : open_bracket_idx + 1])

        # Tìm dấu `]` đóng tương ứng với `[` của `words`
        depth = 1
        i = open_bracket_idx + 1
        quote: str | None = None
        escaped = False
        close_bracket_idx: int | None = None

        while i < len(content):
            ch = content[i]
            if quote:
                if escaped:
                    escaped = False
                elif ch == "\\":
                    escaped = True
                elif ch == quote:
                    quote = None
            else:
                if ch in ("'", '"', "`"):
                    quote = ch
                elif ch == "[":
                    depth += 1
                elif ch == "]":
                    depth -= 1
                    if depth == 0:
                        close_bracket_idx = i
                        break
            i += 1

        if close_bracket_idx is None:
            result_parts.append(content[open_bracket_idx + 1 :])
            break

        inner = content[open_bracket_idx + 1 : close_bracket_idx]
        raw_items = split_top_level_items(inner)

        # Chỉ sort nếu các phần tử có key `word`
        sortable_entries: list[tuple[int, str, str]] = []
        has_word_items = False

        for idx, raw_item in enumerate(raw_items):
            stripped = raw_item.strip()
            if not stripped:
                continue
            word_val = extract_word_value(stripped)
            if word_val:
                has_word_items = True
            sortable_entries.append((idx, word_val, stripped))

        if has_word_items and len(sortable_entries) > 1:
            # Xác định indent của phần tử đầu tiên để giữ format đẹp
            first_item_match = re.search(r"[^\s]", inner)
            line_start = inner.rfind("\n", 0, first_item_match.start()) + 1 if first_item_match else 0
            indent_match = re.match(r"[ \t]*", inner[line_start : first_item_match.start()]) if first_item_match else None
            item_indent = indent_match.group(0) if indent_match and indent_match.group(0) else "    "

            # Kiểm tra mảng gốc có dấu phẩy ở cuối không
            had_trailing_comma = bool(re.search(r",\s*$", inner))

            # Sort A-Z theo word (không phân biệt hoa/thường), giữ thứ tự gốc nếu bằng nhau
            sortable_entries.sort(key=lambda entry: (entry[1].lower(), entry[1], entry[0]))

            rebuilt_lines: list[str] = []
            total = len(sortable_entries)
            for i_entry, (_, _, item_str) in enumerate(sortable_entries):
                # Chuẩn hóa thụt đầu dòng cho object nhiều dòng nếu có
                lines = item_str.splitlines() or [item_str]
                if len(lines) == 1:
                    formatted_item = f"{item_indent}{lines[0].strip()}"
                else:
                    formatted_item = "\n".join(
                        f"{item_indent}{ln.strip()}" if idx_ln == 0 else f"{item_indent}{ln}"
                        for idx_ln, ln in enumerate(lines)
                    )

                is_last = i_entry == total - 1
                if not is_last or had_trailing_comma:
                    formatted_item += ","
                rebuilt_lines.append(formatted_item)

            # Giữ indent của dòng đóng `]` nếu có
            close_line_start = content.rfind("\n", 0, close_bracket_idx) + 1
            closing_indent = content[close_line_start:close_bracket_idx]
            if not closing_indent.isspace():
                closing_indent = ""

            new_inner = "\n" + "\n".join(rebuilt_lines) + "\n" + closing_indent
            result_parts.append(new_inner)
            sorted_count += 1
        else:
            result_parts.append(inner)

        result_parts.append("]")
        pos = close_bracket_idx + 1

    return "".join(result_parts), sorted_count


def main() -> None:
    if not TARGET_DIR.exists() or not TARGET_DIR.is_dir():
        print(f"Không tìm thấy thư mục: {TARGET_DIR}")
        return

    js_files = sorted(TARGET_DIR.rglob("*.js"))
    if not js_files:
        print(f"Không có file .js nào trong: {TARGET_DIR}")
        return

    total_files_updated = 0
    total_arrays_sorted = 0

    for js_path in js_files:
        original = js_path.read_text(encoding="utf-8")
        updated, count = sort_words_arrays_in_js(original)
        if count > 0 and updated != original:
            js_path.write_text(updated, encoding="utf-8")
            total_files_updated += 1
            total_arrays_sorted += count
            print(f"[OK] {js_path.relative_to(BASE_DIR)}: đã sort {count} mảng words")
        else:
            print(f"[SKIP] {js_path.relative_to(BASE_DIR)}: không có thay đổi")

    print(f"\nHoàn tất. Cập nhật {total_files_updated} file, sort {total_arrays_sorted} mảng words.")


if __name__ == "__main__":
    main()