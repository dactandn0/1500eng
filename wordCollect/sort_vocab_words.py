from pathlib import Path
import re
import sys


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
    """Lấy giá trị của key `word` trong object JS."""
    match = re.search(
        r"""(?:["']?\bword\b["']?)\s*:\s*(?P<q>["'])(?P<val>(?:\\.|(?!(?P=q)).)*)(?P=q)""",
        item_text,
    )
    if not match:
        return ""
    raw_val = match.group("val")
    return re.sub(r"\\(.)", r"\1", raw_val).strip()


def sort_words_arrays_in_js(content: str, newline: str = "\n") -> tuple[str, int, int]:
    """
    Trả về: (nội_dung_mới, số_mảng_words_tìm_thấy, số_mảng_words_đã_sort)
    """
    pattern = re.compile(r"""\bwords\s*:\s*\[""", re.MULTILINE)
    pos = 0
    found_count = 0
    sorted_count = 0
    result_parts: list[str] = []

    while True:
        match = pattern.search(content, pos)
        if not match:
            result_parts.append(content[pos:])
            break

        found_count += 1
        open_bracket_idx = match.end() - 1
        result_parts.append(content[pos : open_bracket_idx + 1])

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

        sortable_entries: list[tuple[int, str, str]] = []
        valid_word_items = 0

        for idx, raw_item in enumerate(raw_items):
            stripped = raw_item.strip()
            if not stripped:
                continue
            word_val = extract_word_value(stripped)
            if word_val:
                valid_word_items += 1
            sortable_entries.append((idx, word_val, stripped))

        if valid_word_items > 1 and len(sortable_entries) > 1:
            first_non_ws = re.search(r"[^\s]", inner)
            if first_non_ws:
                line_start = inner.rfind("\n", 0, first_non_ws.start()) + 1
                indent_match = re.match(r"[ \t]*", inner[line_start : first_non_ws.start()])
                item_indent = indent_match.group(0) if indent_match and indent_match.group(0) else "    "
            else:
                item_indent = "    "

            had_trailing_comma = bool(re.search(r",\s*$", inner))

            sortable_entries.sort(key=lambda entry: (entry[1].lower(), entry[1], entry[0]))

            rebuilt_items: list[str] = []
            total = len(sortable_entries)
            for idx_entry, (_, _, item_str) in enumerate(sortable_entries):
                lines = item_str.splitlines() or [item_str]
                formatted_lines = [
                    f"{item_indent}{lines[0].strip()}",
                    *[f"{item_indent}{ln}" for ln in lines[1:]],
                ]
                formatted_item = "\n".join(formatted_lines)
                is_last = idx_entry == total - 1
                if not is_last or had_trailing_comma:
                    formatted_item += ","
                rebuilt_items.append(formatted_item)

            close_line_start = content.rfind("\n", 0, close_bracket_idx) + 1
            closing_indent = content[close_line_start:close_bracket_idx]
            if not closing_indent or not all(c in " \t" for c in closing_indent):
                closing_indent = ""

            new_inner = "\n" + "\n".join(rebuilt_items) + "\n" + closing_indent
            result_parts.append(new_inner)
            sorted_count += 1
        else:
            result_parts.append(inner)

        result_parts.append("]")
        pos = close_bracket_idx + 1

    merged = "".join(result_parts)
    if newline != "\n":
        merged = merged.replace("\n", newline)
    return merged, found_count, sorted_count


def main() -> None:
    script_dir = Path(__file__).resolve().parent
    target_dir = Path(sys.argv[1]).resolve() if len(sys.argv) > 1 else (script_dir / "categories_voca")

    print(f"Script dir : {script_dir}")
    print(f"Target dir : {target_dir}")

    if not target_dir.exists() or not target_dir.is_dir():
        print("Lỗi: Không tìm thấy thư mục đích.")
        return

    js_files = sorted(target_dir.rglob("*.js"))
    print(f"Tìm thấy {len(js_files)} file .js\n")

    if not js_files:
        return

    updated_files = 0
    total_sorted_arrays = 0

    for js_path in js_files:
        raw_bytes = js_path.read_bytes()
        has_bom = raw_bytes.startswith(b"\xef\xbb\xbf")
        text_with_bom = raw_bytes.decode("utf-8-sig")
        newline = "\r\n" if "\r\n" in text_with_bom else "\n"
        normalized = text_with_bom.replace("\r\n", "\n")

        updated_norm, found_cnt, sorted_cnt = sort_words_arrays_in_js(normalized, newline="\n")
        final_text = updated_norm.replace("\n", newline)

        rel = js_path.relative_to(script_dir) if js_path.is_relative_to(script_dir) else js_path
        if found_cnt == 0:
            print(f"[NO-WORDS] {rel}: không thấy `words: [`")
            continue

        if final_text != text_with_bom:
            out_bytes = (b"\xef\xbb\xbf" if has_bom else b"") + final_text.encode("utf-8")
            js_path.write_bytes(out_bytes)
            updated_files += 1
            total_sorted_arrays += sorted_cnt
            print(f"[UPDATED]  {rel}: sort {sorted_cnt}/{found_cnt} mảng words")
        else:
            print(f"[UNCHANGED]{rel}: tìm thấy {found_cnt} mảng words nhưng thứ tự không đổi")

    print(f"\nXong: cập nhật {updated_files} file, sort {total_sorted_arrays} mảng words.")


if __name__ == "__main__":
    main()