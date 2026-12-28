"""작업기록.md 를 고친다.  log.py show | add <번호> <할 일> | done <번호> | other <번호> | merge <받기 전의 원래 것> <내가 고친 것>
merge: 지금 파일(상대가 올린 것)에 내가 더한 기록 묶음을 맨 위에 얹고, 「다음에 할 일」에서 내가 더하고 지운 줄을 옮긴다"""
import datetime, os, re, sys
F = os.path.join(os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__)))), '작업기록.md'); s = open(F, encoding='utf8').read()
A, B = '## 지금 하는 중\n', '\n## '
i = s.index(A) + len(A); j = s.index(B, i); L = [x for x in s[i:j].split('\n') if x.startswith('- [')]
c = sys.argv[1]
if c == 'merge':
    def cut(t):
        a, b = t.index('## 다음에 할 일\n'), t.index('## 기록\n'); body = t[b + len('## 기록\n'):]
        k = re.search(r'\n그 전의 일은 ', body); tail = body[k.start():] if k else ''; body = body[:k.start()] if k else body
        return t[:a], [x for x in t[a:b].split('\n')[1:] if x.strip()], [('### ' + x).strip() for x in re.split(r'(?m)^### ', body)[1:]], tail
    base, mine = (cut(open(p, encoding='utf8').read()) for p in sys.argv[2:4]); H, T, R, tail = cut(s)
    T = [x for x in T if x not in base[1] or x in mine[1]] + [x for x in mine[1] if x not in base[1] and x not in T]
    R = [x for x in mine[2] if x not in base[2] and x not in R] + R
    open(F, 'w', encoding='utf8').write(H + '## 다음에 할 일\n' + '\n'.join(T) + '\n\n## 기록\n\n' + '\n\n'.join(R) + '\n' + tail); sys.exit()
me = sys.argv[2] if len(sys.argv) > 2 else ''
now = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).strftime('%m-%d %H:%M')
if c == 'show': print('\n'.join(L) or '(아무도 안 하는 중)'); sys.exit()
if c == 'other': print('\n'.join(x for x in L if not x.startswith(f'- [{me}]'))); sys.exit()
L = [x for x in L if not x.startswith(f'- [{me}]')]
if c == 'add': L.append(f'- [{me}] {now} 부터: {" ".join(sys.argv[3:])}')
open(F, 'w', encoding='utf8').write(s[:i] + '\n' + ('\n'.join(L) or '(아무도 안 하는 중)') + '\n' + s[j:])
