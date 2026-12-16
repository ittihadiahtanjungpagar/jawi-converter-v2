path = r'C:\Users\SufiGamerZ\Desktop\Webapps\jawiconverterv2\jawi-converter.html'
with open(path, 'r', encoding='utf8') as f:
    content = f.read()

import re
tables = [(m.start(), m.group()) for m in re.finditer(r'<table', content)]
print(f'Total <table> occurrences: {len(tables)}')

wrap_count = content.count('<div class="tbl-wrap">')
print(f'Total <div class="tbl-wrap"> occurrences: {wrap_count}')

wrapped = 0
unwrapped = 0
for pos, table in tables:
    before = content[:pos]
    if '<div class="tbl-wrap">' in before:
        wrapped += 1
    else:
        unwrapped += 1
        start = max(0, pos - 50)
        end = min(len(content), pos + 50)
        print(f'Unwrapped table at {pos}: ...{content[start:end]}...')

print(f'Wrapped: {wrapped}, Unwrapped: {unwrapped}')