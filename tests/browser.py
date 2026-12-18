"""Optional acceptance test. Run from project root on a new temporary local database."""
from playwright.sync_api import sync_playwright
import tempfile, subprocess, os, time
with tempfile.TemporaryDirectory() as tmp, sync_playwright() as pw:
    proc=subprocess.Popen(['node','server.js'],env={**os.environ,'DB_FILE':tmp+'/test.sqlite','PORT':'3128','STAFF_KEY':'test'})
    try:
        b=pw.chromium.launch()
        context=b.new_context(viewport=dict(width=360,height=800))
        p=context.new_page()
        errors=[]
        p.on('pageerror',lambda err:errors.append(str(err)))
        def go(path):
            p.goto('http://127.0.0.1:3128/'+path)
            p.wait_for_selector('header')
            assert p.evaluate('document.documentElement.scrollWidth <= innerWidth'),path
        def click(cmd):
            p.locator('[data-act="'+cmd+'"]').click()
        def wait(txt):p.get_by_text(txt,exact=False).first.wait_for()
        go('map')
        p.locator('[data-place="3"]').click()
        wait('Визит-центр')
        go('mill?qr=1')
        click('tab:1')
        p.locator('[data-part="2"]').click()
        wait('Зерновой ковш')
        click('tab:2')
        p.locator('[data-answer="0-1"]').click()
        wait('Верно!')
        click('preview')
        wait('К заданию и печати')
        click('close')
        go('salt')
        
        for state in ['Отмена','Отклонено','Успех']:
            click('buy')
            click('pay:'+state)
            wait('История заказов')
        go('salt')
        wait('Оживить варницу')
        go('data')
        p.locator('[data-consent=analytics]').check()
        p.wait_for_function("U.analytics===true")
        go('')
        click('download')
        wait('Маршрут сохранён')
        p.wait_for_function("navigator.serviceWorker.controller!==null")
        context.set_offline(True)
        for name in ['mill','salt','pier']:
            go(name)
            click('preview')
            wait('Готово')
            click('close')
        context.set_offline(False)
        p.wait_for_function("async()=> (await queue('getAll')).length===0")
        p.set_viewport_size(dict(width=1366,height=850))
        go('admin')
        p.select_option('#staffId','vera')
        p.fill('#secret','test')
        p.locator('#staff button').click()
        wait('Конверсия')
        assert p.evaluate('D.office.preview===3 && D.office.routes===1')
        assert p.evaluate('document.documentElement.scrollWidth <= innerWidth')
        assert not errors, errors
        print('Browser OK')
        b.close()
    finally:
        proc.terminate()
        proc.wait()
