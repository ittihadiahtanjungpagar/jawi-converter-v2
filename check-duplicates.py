path = r'C:\Users\SufiGamerZ\Desktop\Webapps\jawiconverterv2\jawi-converter.html'
with open(path, 'r', encoding='utf8') as f:
    content = f.read()

import re

# Extract all id attributes from the panel-nota section
section_start = content.index('<section class="tab-panel" data-panel="nota"')
section_end = content.index('</section>', section_start)
section_content = content[section_start:section_end]

# Find all id attributes
ids = re.findall(r'id="([^"]+)"', section_content)
print(f'IDs found in panel-nota section: {ids}')

# Check for duplicates
from collections import Counter
id_counts = Counter(ids)
duplicates = {k: v for k, v in id_counts.items() if v > 1}
if duplicates:
    print(f'DUPLICATE IDs found: {duplicates}')
else:
    print('No duplicate IDs in panel-nota section')

# Check total unique vs total
print(f'Total IDs: {len(ids)}, Unique: {len(set(ids))}')