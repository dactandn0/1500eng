import re
import traceback
from datetime import datetime
from pathlib import Path
from collections import defaultdict

# ==============================================================================
# CẤU HÌNH ĐƯỜNG DẪN
# ==============================================================================
BASE_DIR = Path(__file__).parent
ROOT = BASE_DIR / "categories_voca"
TARGET_LIST_FILE = ROOT / "check_dup_remove_for_files.txt"
REPORT_FILE = BASE_DIR / "duplicate_words.txt"
REMOVED_LOG_FILE = BASE_DIR / "removed_duplicates_log.txt"

# Chế độ chạy thử:
#   True  = Chỉ quét và in log xem trước, KHÔNG sửa file .js thật
#   False = Thực hiện xóa trực tiếp vào file .js
DRY_RUN = False

# Match dạng: "word": "afraid" hoặc 'word': 'afraid' hoặc word: "afraid"
WORD_PATTERN = re.compile(
    r"""(?:["']?word["']?)\s*:\s*["']([^"']+)["']""",
    re.IGNORECASE,
)


def log(step: str, message: str) -> None:
    """In log có mốc thời gian và nhãn bước để dễ theo dõi quá trình chạy."""
    now = datetime.now().strftime("%H:%M:%S")
    print(f"[{now}] [{step:<8}] {message}")


def print_guide() -> None:
    """In hướng dẫn sử dụng ra console để người dùng dễ đọc và nắm cách chạy."""
    guide = f"""
================================================================================
                        HƯỚNG DẪN SỬ DỤNG TOOL LỌC TỪ TRÙNG
================================================================================
1. Cấu trúc thư mục mong đợi:
   - {BASE_DIR.name}/
       ├── {Path(__file__).name}          (file script này)
       └── {ROOT.name}/
           ├── check_dup_remove_for_files.txt   (chứa tên các file JS cần XÓA từ trùng)
           └── *.js                             (các file từ vựng JS cần quét)

2. Nguyên tắc xóa trùng:
   - Script quét toàn bộ file *.js trong '{ROOT.name}'.
   - Nếu một 'word' (so sánh không phân biệt hoa/thường, đã strip khoảng trắng)
     xuất hiện ở >= 2 file JS:
       + File nào CÓ TÊN trong 'check_dup_remove_for_files.txt' -> sẽ bị XÓA object
         chứa 'word' đó.
       + File nào KHÔNG CÓ TÊN trong file .txt -> được GIỮ NGUYÊN làm bản gốc.
   - Lưu ý: Nếu cả 2 file trùng nhau ĐỀU nằm trong file .txt, script sẽ giữ lại
     ở file xuất hiện trước theo thứ tự danh sách trong file .txt và xóa ở file sau.

3. Các file output tạo ra cùng cấp với script:
   - {REPORT_FILE.name}        : Từ trùng giữa các file KHÔNG nằm trong check_dup_remove_for_files.txt.
   - {REMOVED_LOG_FILE.name}   : Chi tiết các từ đã xóa và xóa ở file nào.

4. Chế độ chạy hiện tại:
   - DRY_RUN = {DRY_RUN}
     -> True : Chỉ xem trước (không sửa file .js).
     -> False: Thực hiện xóa trực tiếp vào file .js (nên backup/git commit trước).
================================================================================
"""
    print(guide)


def load_target_files(txt_path: Path) -> list[str]:
    """Đọc danh sách tên file JS cần xóa từ trùng trong check_dup_remove_for_files.txt."""
    log("CONFIG", f"Đang kiểm tra file cấu hình: {txt_path}")
    if not txt_path.exists():
        log("WARN", f"Không tìm thấy file cấu hình: {txt_path}")
        return []

    targets = []
    seen = set()
    for line_num, raw_line in enumerate(txt_path.read_text(encoding="utf-8-sig").splitlines(), start=1):
        line = raw_line.strip()
        if not line or line.startswith("#") or line.startswith("//"):
            continue
        filename = Path(line).name
        if filename not in seen:
            seen.add(filename)
            targets.append(filename)
            log("CONFIG", f"  + Dòng {line_num}: Thêm '{filename}' vào danh sách ưu tiên xóa trùng")
        else:
            log("CONFIG", f"  - Dòng {line_num}: Bỏ qua '{filename}' (bị lặp trong file txt)")

    return targets


def extract_words(content: str) -> list[str]:
    """Lấy toàn bộ giá trị word trong nội dung file JS."""
    return [m.group(1).strip().lower() for m in WORD_PATTERN.finditer(content)]


def find_matching_brace(text: str, open_idx: int) -> int:
    """
    Tìm vị trí dấu '}' đóng tương ứng với dấu '{' tại open_idx,
    có xử lý chuỗi ngoặc đơn/ngoặc kép/escape để không đếm nhầm '{' hoặc '}' trong text.
    """
    depth = 0
    in_string = None
    escape = False

    for i in range(open_idx, len(text)):
        ch = text[i]

        if escape:
            escape = False
            continue

        if ch == "\\":
            escape = True
            continue

        if in_string:
            if ch == in_string:
                in_string = None
            continue

        if ch in ('"', "'", "`"):
            in_string = ch
        elif ch == "{":
            depth += 1
        elif ch == "}":
            depth -= 1
            if depth == 0:
                return i

    return -1


def remove_words_from_js_content(content: str, words_to_remove: set[str]) -> tuple[str, list[str]]:
    """
    Xóa các object {...} có chứa field 'word' nằm trong words_to_remove.
    Trả về (nội_dung_mới, danh_sách_word_đã_xóa).
    """
    if not words_to_remove:
        return content, []

    removed_words: list[str] = []
    spans_to_remove: list[tuple[int, int]] = []

    for match in WORD_PATTERN.finditer(content):
        word_val = match.group(1).strip().lower()
        if word_val not in words_to_remove:
            continue

        word_pos = match.start()
        open_brace = content.rfind("{", 0, word_pos)
        while open_brace != -1:
            close_brace = find_matching_brace(content, open_brace)
            if close_brace != -1 and close_brace > match.end():
                if not spans_to_remove or open_brace >= spans_to_remove[-1][1]:
                    start_idx = open_brace
                    end_idx = close_brace + 1

                    # Nuốt dấu phẩy ngay sau '}' nếu có
                    after = content[end_idx:]
                    comma_after = re.match(r"^[ \t]*,", after)
                    if comma_after:
                        end_idx += comma_after.end()
                    else:
                        # Nếu không có dấu phẩy sau, kiểm tra dấu phẩy ngay trước '{'
                        before = content[:start_idx]
                        comma_before = re.search(r",[ \t]*$", before)
                        if comma_before:
                            start_idx = comma_before.start()

                    # Dọn khoảng trắng / dòng trống dư thừa đi kèm block bị xóa
                    line_start = content.rfind("\n", 0, start_idx)
                    if line_start != -1 and content[line_start + 1 : start_idx].strip() == "":
                        start_idx = line_start + 1

                    line_end = content.find("\n", end_idx)
                    if line_end != -1 and content[end_idx:line_end].strip() == "":
                        end_idx = line_end + 1

                    spans_to_remove.append((start_idx, end_idx))
                    removed_words.append(word_val)
                break
            open_brace = content.rfind("{", 0, open_brace)

    if not spans_to_remove:
        return content, []

    parts: list[str] = []
    cursor = 0
    for start_idx, end_idx in spans_to_remove:
        parts.append(content[cursor:start_idx])
        cursor = end_idx
    parts.append(content[cursor:])

    new_content = "".join(parts)
    # Dọn dấu phẩy thừa ngay trước ']' nếu phần tử cuối cùng của mảng bị xóa
    new_content = re.sub(r",(\s*[\]}])", r"\1", new_content)
    # Gom bớt >= 3 dòng trống liên tiếp thành 2 dòng trống
    new_content = re.sub(r"\n{3,}", "\n\n", new_content)

    return new_content, removed_words


def run() -> None:
    print_guide()
    log("START", f"Bắt đầu chạy script tại thư mục: {BASE_DIR}")

    if not ROOT.exists():
        log("ERROR", f"Không tìm thấy thư mục dữ liệu: {ROOT}")
        return

    # BƯỚC 1: Đọc danh sách file ưu tiên xóa từ file txt
    target_files = load_target_files(TARGET_LIST_FILE)
    target_set = set(target_files)
    if not target_files:
        log("WARN", "Danh sách file ưu tiên xóa đang trống -> Script chỉ quét báo cáo, không xóa từ nào.")

    # BƯỚC 2: Quét toàn bộ file .js trong categories_voca
    print("-" * 80)
    log("SCAN", f"Đang tìm toàn bộ file *.js trong: {ROOT}")
    js_files = sorted(ROOT.rglob("*.js"))
    log("SCAN", f"Tìm thấy {len(js_files)} file *.js")

    file_contents: dict[Path, str] = {}
    word_files: defaultdict[str, set[str]] = defaultdict(set)

    for idx, js_file in enumerate(js_files, start=1):
        rel_path = js_file.relative_to(BASE_DIR)
        try:
            content = js_file.read_text(encoding="utf-8-sig")
        except Exception as e:
            log("ERROR", f"[{idx}/{len(js_files)}] Lỗi đọc file {rel_path}: {e}")
            continue

        file_contents[js_file] = content
        words = extract_words(content)
        for word in words:
            word_files[word].add(js_file.name)

        tag = "TARGET-XÓA" if js_file.name in target_set else "GIỮ-GỐC"
        log("READ", f"[{idx}/{len(js_files)}] {rel_path} ({tag}) -> đọc được {len(words)} mục từ")

    # BƯỚC 3: Tìm các từ xuất hiện ở >= 2 file
    print("-" * 80)
    log("ANALYZE", "Đang đối chiếu từ trùng lặp giữa các file...")
    duplicates = {
        word: sorted(files)
        for word, files in word_files.items()
        if len(files) > 1
    }

    report_duplicates = {
        word: files
        for word, files in duplicates.items()
        if not any(fname in target_set for fname in files)
    }

    log("ANALYZE", f"Tổng số từ duy nhất                 : {len(word_files)}")
    log("ANALYZE", f"Số từ bị trùng (>=2 file)           : {len(duplicates)}")
    log("ANALYZE", f"Số từ ghi vào {REPORT_FILE.name} : {len(report_duplicates)}")

    if report_duplicates:
        print(f"\nDanh sách các từ bị trùng (không dính tới {TARGET_LIST_FILE.name}):")
        for word in sorted(report_duplicates):
            print(f"  * {word:<22} -> xuất hiện ở: [{', '.join(report_duplicates[word])}]")
    else:
        print(f"\nKhông có từ trùng nào ngoài phạm vi {TARGET_LIST_FILE.name}.")

    # Lưu báo cáo trùng lặp
    with REPORT_FILE.open("w", encoding="utf-8") as f:
        for word in sorted(report_duplicates):
            f.write(f"{word} in [{', '.join(report_duplicates[word])}]\n")
    log("SAVE", f"Đã xuất báo cáo từ trùng ra: {REPORT_FILE.name}")

    # BƯỚC 4: Xác định từ nào cần xóa ở từng file thuộc check_dup_remove_for_files.txt
    print("-" * 80)
    log("CLEAN", "Đang lọc danh sách từ cần xóa theo cấu hình check_dup_remove_for_files.txt...")
    words_to_delete_by_filename: defaultdict[str, set[str]] = defaultdict(set)

    for word, files_with_word in duplicates.items():
        targets_having_word = [fname for fname in target_files if fname in files_with_word]
        if not targets_having_word:
            continue

        has_non_target = any(fname not in target_set for fname in files_with_word)
        files_to_clean = targets_having_word if has_non_target else targets_having_word[1:]

        for fname in files_to_clean:
            words_to_delete_by_filename[fname].add(word)

    removed_logs: list[str] = []
    total_removed_count = 0

    for js_file, content in file_contents.items():
        del_words = words_to_delete_by_filename.get(js_file.name)
        if not del_words:
            if js_file.name in target_set:
                log("SKIP", f"File '{js_file.name}': Không có từ trùng nào cần xóa.")
            continue

        new_content, removed_list = remove_words_from_js_content(content, del_words)
        if not removed_list:
            log("WARN", f"File '{js_file.name}': Tìm thấy {len(del_words)} từ cần xóa nhưng không khớp cấu trúc object {{...}}.")
            continue

        total_removed_count += len(removed_list)
        action_step = "DRY-RUN" if DRY_RUN else "DELETED"
        log(action_step, f"File '{js_file.name}': {'Sẽ xóa' if DRY_RUN else 'Đã xóa'} {len(removed_list)} từ -> {', '.join(sorted(removed_list))}")

        for w in sorted(removed_list):
            removed_logs.append(f"{js_file.name}: {w}")

        if not DRY_RUN:
            js_file.write_text(new_content, encoding="utf-8")
            log("WRITE", f"Đã lưu thay đổi vào file: {js_file.name}")

    with REMOVED_LOG_FILE.open("w", encoding="utf-8") as f:
        for entry in removed_logs:
            f.write(entry + "\n")

    # BƯỚC 5: Tổng kết
    print("=" * 80)
    log("SUMMARY", f"Hoàn tất! Tổng số mục từ đã xử lý xóa: {total_removed_count}")
    log("SUMMARY", f"File báo cáo trùng lặp : {REPORT_FILE}")
    log("SUMMARY", f"File log các từ đã xóa : {REMOVED_LOG_FILE}")
    if DRY_RUN:
        log("NOTE", "Đang chạy ở chế độ DRY_RUN = True (chưa ghi đè file JS).")
    print("=" * 80)


def pause_exit() -> None:
    """Dừng màn hình console để người dùng đọc log trước khi đóng cửa sổ."""
    try:
        input("\nNhấn phím Enter để thoát...")
    except EOFError:
        pass


if __name__ == "__main__":
    try:
        run()
    except Exception:
        print("\n[FATAL ERROR] Script gặp lỗi không mong muốn:")
        traceback.print_exc()
    finally:
        pause_exit()
