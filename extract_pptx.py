from pptx import Presentation
import os
import json

def extract_text_from_pptx(pptx_path):
    """Trích xuất text từ file PowerPoint"""
    try:
        prs = Presentation(pptx_path)
        content = {
            'filename': os.path.basename(pptx_path),
            'slides': []
        }
        
        for slide_num, slide in enumerate(prs.slides, 1):
            slide_content = {
                'slide_number': slide_num,
                'text': []
            }
            
            # Lấy text từ các shape trong slide
            for shape in slide.shapes:
                if hasattr(shape, "text"):
                    text = shape.text.strip()
                    if text:
                        slide_content['text'].append(text)
            
            if slide_content['text']:
                content['slides'].append(slide_content)
        
        return content
    except Exception as e:
        return {'filename': os.path.basename(pptx_path), 'error': str(e)}

# Danh sách các file PPTX
pptx_files = [
    'AT-BM-TT_1.pptx',
    'AT-BM-TT_2 (2).pptx',
    'AT-BM-TT_3_1.pptx',
    'AT-BM-TT_3_2.pptx',
    'AT-BM-TT_4 (1).pptx',
    'AT-BM-TT_5 (1).pptx',
    'AT-BM-TT_6.pptx',
    'AT-BM-TT_7 (1).pptx',
    'AT-BM-TT_8.pptx'
]

all_content = []

print("Đang trích xuất nội dung từ các file PowerPoint...\n")

for pptx_file in pptx_files:
    file_path = os.path.join(r'd:\PROJECT\quizATTT', pptx_file)
    if os.path.exists(file_path):
        print(f"Đang đọc: {pptx_file}")
        content = extract_text_from_pptx(file_path)
        all_content.append(content)
        
        # In tóm tắt
        if 'error' not in content:
            print(f"  ✓ Đã đọc {len(content['slides'])} slides")
            # In tiêu đề của slide đầu tiên (thường là tiêu đề chương)
            if content['slides'] and content['slides'][0]['text']:
                print(f"  📌 Chủ đề: {content['slides'][0]['text'][0][:80]}...")
        else:
            print(f"  ✗ Lỗi: {content['error']}")
        print()

# Lưu kết quả vào file JSON
output_file = 'pptx_content.json'
with open(output_file, 'w', encoding='utf-8') as f:
    json.dump(all_content, f, ensure_ascii=False, indent=2)

print(f"\n✓ Đã lưu toàn bộ nội dung vào file: {output_file}")
print(f"Tổng cộng: {len(all_content)} file đã được xử lý")

# Tạo file tóm tắt dễ đọc
summary_file = 'pptx_summary.txt'
with open(summary_file, 'w', encoding='utf-8') as f:
    for content in all_content:
        if 'error' not in content:
            f.write(f"\n{'='*80}\n")
            f.write(f"FILE: {content['filename']}\n")
            f.write(f"{'='*80}\n\n")
            
            for slide in content['slides'][:5]:  # Chỉ lấy 5 slide đầu của mỗi file
                f.write(f"\n--- SLIDE {slide['slide_number']} ---\n")
                for text in slide['text']:
                    f.write(f"{text}\n")
                f.write("\n")

print(f"✓ Đã tạo file tóm tắt: {summary_file}")
