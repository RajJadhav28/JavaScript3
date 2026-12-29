use this following script for split pdf and create folder add pdfs in that and replace folder in script 

importos
frompypdfimportPdfReader, PdfWriter

# ==============================
# Configuration
# ==============================
INPUT_FOLDER =r"D:\Ashoka"
OUTPUT_FOLDER =r"D:\Ashoka\split'"

# Create output directory if it doesn't exist
os.makedirs(OUTPUT_FOLDER, exist_ok=True)

# ==============================
# Process PDFs
# ==============================
pdf_files = [f for f inos.listdir(INPUT_FOLDER) if f.lower().endswith(".pdf")]

ifnot pdf_files:
 print("No PDF files found.")
 exit()

for pdf_file in pdf_files:

 pdf_path =os.path.join(INPUT_FOLDER, pdf_file)

# Folder name = PDF name without extension
 folder_name =os.path.splitext(pdf_file)[0]

 output_dir =os.path.join(OUTPUT_FOLDER, folder_name)

# Create folder
os.makedirs(output_dir, exist_ok=True)

 print(f"\nProcessing: {pdf_file}")

try:
 reader =PdfReader(pdf_path)
 total_pages = len(reader.pages)

for page_num inrange(total_pages):
 writer =PdfWriter()
 writer.add_page(reader.pages[page_num])

 output_pdf =os.path.join(
 output_dir,
f"{folder_name}_Page_{page_num + 1}.pdf"
 )

with open(output_pdf, "wb") as f:
 writer.write(f)

 print(f"✓ Split into {total_pages} pages")
 print(f"✓ Saved to: {output_dir}")

exceptExceptionas e:
 print(f"✗ Error processing {pdf_file}: {e}")

print("\n===================================")
print("All PDFs processed successfully.")
print("===================================")