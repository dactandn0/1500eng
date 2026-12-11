
import re
from pathlib import Path
from collections import defaultdict

# Folder chứa các file JS
ROOT = Path(__file__).parent / "categories_voca"

# word -> danh sách file chứa word
word_files = defaultdict(set)

# Match dạng: "word": "afraid" hoặc 'word': 'afraid'
WORD_PATTERN = re.compile(
    r"""["']word["']\s*:\s*["']([^"']+)["']"""
)

for js_file in ROOT.rglob("*.js"):
    try:
        content = js_file.read_text(encoding="utf-8-sig")
    except Exception as e:
        print(f"Error reading {js_file}: {e}")
        continue

    words = WORD_PATTERN.findall(content)

    for word in words:
        word_files[word.strip().lower()].add(js_file.name)

# Chỉ lấy những từ xuất hiện trong ít nhất 2 file
duplicates = {
    word: files
    for word, files in word_files.items()
    if len(files) > 1
}

# Output
print(f"Total unique words : {len(word_files)}")
print(f"Duplicate words    : {len(duplicates)}")
print("-" * 60)

for word in sorted(duplicates):
    files = sorted(duplicates[word])
    print(f"{word} in [{', '.join(files)}]")

# Xuất ra file txt
output = Path(__file__).parent / "duplicate_words.txt"

with output.open("w", encoding="utf-8") as f:
    for word in sorted(duplicates):
        files = sorted(duplicates[word])
        f.write(f"{word} in [{', '.join(files)}]\n")

print(f"\nSaved: {output}")
