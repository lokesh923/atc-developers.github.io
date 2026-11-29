const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(); const p = await b.newPage({viewport:{width:1366,height:768}});
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => { if (m.type() === 'error') errs.push(m.text()); });
  await p.goto('http://127.0.0.1:8766/index.html');
  await p.waitForFunction(() => !document.getElementById('btnStart').disabled, null, {timeout: 20000});
  await p.screenshot({path:'s0.png'});
  await p.click('#btnNext'); await p.click('.mode[data-m="practice"]'); await p.click('#btnStart');
  await p.click('#btnList'); await p.fill('#qSearch', 'bed count'); await p.click('#qList button');
  const setQ = s => p.evaluate(s => ed.setValue(s), s);
  const txt = id => p.evaluate(id => document.getElementById(id).innerText.replace(/\s+/g, ' ').slice(0, 300), id);
  const tries = [
    "SELECT RoomType AS ROOMTYPE, SUM(BedCount) AS `Total Beds` FROM room GROUP BY RoomType;",
    "select roomtype, sum(coalesce(bedcount,0)) as \"TOTAL BEDS\" from Room group by roomtype order by 2 desc",
    "SELECT RoomType, COUNT(*) FROM room GROUP BY RoomType",
    "SELECT RoomType FROM room",
    "SELECT room_type, SUM(bed_count) FROM Rooms GROUP BY room_type",
    "SELEC * FROM room",
  ];
  for (const t of tries) { await setQ(t); await p.click('#btnSubmit'); await p.waitForTimeout(300); console.log('>>', t.slice(0, 60), '\n   ', await txt('vTests')); }
  await setQ(tries[0]); await p.click('#btnRun'); await p.waitForTimeout(200); console.log('RUN', await txt('vOutput'));
  await p.screenshot({path:'s1.png'});
  await p.click('.tabs .t[data-v="vSchema"]'); await p.screenshot({path:'s2.png'});
  await p.click('#vSchema button[data-t="room"]'); await p.waitForTimeout(200); console.log('PREVIEW', (await txt('prevSub')));
  await p.click('#ovPrev [data-close]');
  // MySQL-flavour checks on other questions
  const cases = {"1S34": "SELECT m.moviename AS TITLE, m.duration_mins/60 AS DURATION_HOURS FROM movie m JOIN movielicense ml ON m.licenseid=ml.licenseid WHERE ml.rightstype=\"free\"",
    "1S38": "SELECT CONCAT(s.first_name,' ',s.last_name) StaffName, s.position, SUM(o.total_amount) TotalSales FROM staffs s INNER JOIN orders o USING(staff_id) WHERE o.status='Completed' GROUP BY s.staff_id ORDER BY TotalSales DESC",
    "2S29": "SELECT first_name, last_name, birth_date AS BIRTH FROM users WHERE YEAR(birth_date)>=1984 AND MONTHNAME(birth_date)='November'",
    "2S19": "SELECT p.payment_id, b.booking_id, b.pickup_location, b.dropoff_location FROM bookings b JOIN payments p ON p.booking_id=b.booking_id WHERE HOUR(b.booking_time) >= 14 AND HOUR(b.booking_time) < 17",
    "2S35": "SELECT username AS UserName, email AS EmailID FROM users WHERE RIGHT(phone,2)='29'",
    "2S17": "SELECT g.genre_name, COUNT(*) track_count FROM tracks t JOIN genres g ON g.genre_id=t.genre_id GROUP BY g.genre_name ORDER BY track_count DESC, genre_name LIMIT 1",
    "2S28": "SELECT first_name, SUBSTRING(contact_number,1,2) AS COUNTRYCODE FROM users",
    "1S16": "SELECT planid, notes, DATEDIFF(end_date,start_date) AS duration_in_days FROM diet_plan WHERE daily_calorie_limit<2000",
    "1S02": "SELECT e.name ENCLOSURE_NAME, COUNT(*) TOTAL_VISITORS FROM enclosure_visit v JOIN enclosure e ON e.enclosure_id=v.enclosure_id GROUP BY e.name ORDER BY TOTAL_VISITORS"};
  for (const [k, sql] of Object.entries(cases)) {
    const r = await p.evaluate(([k, sql]) => { const q = QS.find(x => x.key === k); return [1,2,3].map(s => { try { const c = check(q, exec(q.schema, s, sql), expected(q, s)); return c.ok ? "ok" : c.why; } catch (e) { return "ERR " + e.message; } }).join(" | "); }, [k, sql]);
    console.log(k, r);
  }
  // exam mode
  await p.click('#btnFinish'); await p.click('#btnNext'); await p.click('.mode[data-m="exam"]'); await p.click('#btnStart');
  console.log('exam', await p.evaluate(() => S.list.length + ' ' + $('timer').innerText + ' ' + $('attempted').innerText));
  await setQ("SELECT 1"); await p.click('#btnSubmit'); await p.waitForTimeout(300); console.log('exam submit', await txt('vTests'));
  await p.screenshot({path:'s3.png'});
  p.once('dialog', d => d.accept()); await p.click('#btnFinish'); await p.waitForTimeout(200); console.log('end', await txt('endRows'));
  const m = await b.newPage({viewport:{width:390,height:844}}); await m.goto('http://127.0.0.1:8766/index.html'); await m.waitForFunction(() => !document.getElementById('btnStart').disabled); await m.screenshot({path:'m0.png'}); await m.click('#btnNext'); await m.click('#btnStart');
  console.log('mobile width', await m.evaluate(() => document.documentElement.scrollWidth)); await m.screenshot({path:'s4.png'});
  console.log('errors', errs); await b.close();
})();
