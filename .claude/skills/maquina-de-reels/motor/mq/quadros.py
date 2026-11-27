# Máquina de Reels © Igor Henrique · @igao.ia — processo que fotografa os quadros (roda 1 ou 2 em paralelo)
import sys, os, json, time
_ASSINATURA = 'MQR-1.0-IH-igao.ia-MEDL'
def main():
    html, ini, fim, pasta, fps, escala, w, h = sys.argv[1], int(sys.argv[2]), int(sys.argv[3]), sys.argv[4], float(sys.argv[5]), float(sys.argv[6]), int(sys.argv[7]), int(sys.argv[8])
    from playwright.sync_api import sync_playwright
    from .pagina import abrir
    os.makedirs(pasta, exist_ok=True)
    with sync_playwright() as pw:
        b, pg, erros = abrir(pw, html, w, h, escala)
        t0 = time.time()
        for f in range(ini, fim):
            nome = os.path.join(pasta, f'f{f:05d}.jpg')
            if os.path.exists(nome) and os.path.getsize(nome) > 1000: continue
            pg.evaluate('t => window.seek(t)', f / fps)
            pg.screenshot(path=nome, type='jpeg', quality=92 if escala >= 1 else 85)
            if (f - ini) % 30 == 29:
                with open(os.path.join(pasta, f'_prog_{ini}.txt'), 'w') as o: o.write(f'{f - ini + 1} {fim - ini} {time.time() - t0:.1f}')
        b.close()
        if erros: print('AVISO página:', ' | '.join(sorted(set(erros)))[:600], file=sys.stderr)
if __name__ == '__main__': main()
