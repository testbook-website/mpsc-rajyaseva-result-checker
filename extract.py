import re
import json

def extract_rolls():
    roll_numbers = set()
    # Read the text from the pdf using PyPDF2 or pdfplumber, wait we can just install PyPDF2
    import PyPDF2
    
    with open('file (1) (7)_260622_163143 (1).pdf', 'rb') as file:
        reader = PyPDF2.PdfReader(file)
        for page in reader.pages:
            text = page.extract_text()
            # Find all 7 digit numbers which are likely roll numbers
            # MPSC roll numbers in this PDF seem to be 7 digits starting with 1, 2, 3, 4, etc.
            matches = re.findall(r'\b\d{7}\b', text)
            for match in matches:
                roll_numbers.add(match)
                
    with open('qualified_rolls.json', 'w') as f:
        json.dump(sorted(list(roll_numbers)), f)
        
    print(f"Extracted {len(roll_numbers)} roll numbers.")

extract_rolls()
