// 常見問題的回答（中英文）。要修改回答，改這個檔案就可以。
// 格式：Q(代號, 分類, 中文問法（用 | 分開）, 英文問法, [中文回答, 原因, [建議]], [英文回答, 原因, [建議]], 依據條文, 重點數字)
const QA = [];
const CODE = {L:'N0030001',LR:'N0030002',MW:'N0030028',LV:'N0030006',GE:'N0030014',GR:'N0030015',PL:'N0030018',SH:'N0030019',LP:'N0030020',LI:'N0050001',EI:'N0050021',OA:'N0050031',OR:'N0050008',OS:'N0060001',UN:'N0020001',DS:'N0020007',MR:'N0020012',MT:'N0020008',ES:'N0090001',EL:'N0090055',HD:'D0020095'};
const Q = (id, cat, zq, eq, zh, en, refs, figs) => QA.push({id, cat, zq: zq.split('|'), eq: eq.split('|'), zh, en, refs: refs.split(' ').map(r => { const i = r.indexOf('-'); return r[0] === '@' ? r : CODE[r.slice(0, i)] + r.slice(i); }), figs});
const CATS = {pay:['工資','Pay'],time:['工時加班','Hours and overtime'],leave:['休假請假','Leave'],end:['離職資遣','Leaving a job'],ins:['保險退休','Insurance and pension'],safe:['職災安全','Injury and safety'],equal:['平等與家庭','Equality and family'],right:['契約與申訴','Contracts and complaints']};
const AFTER27 = new Date() >= new Date(2027, 0, 1);   // 2027 年 1 月 1 日起自動換成新的最低工資
const MIN = AFTER27 ? {m: 30900, h: 205} : {m: 29500, h: 196};
const DOCS = {
 '@minwage': {zh: ['勞動部公告', '歷年最低工資、基本工資調整', '115 年 1 月 1 日起每月 29,500 元、每小時 196 元（114 年 10 月 21 日發布）。\n116 年 1 月 1 日起每月 30,900 元、每小時 205 元（115 年 10 月 16 日發布）。'], en: ['Ministry of Labor notice', 'Minimum wage by year', 'From 1 January 2026: NT$29,500 a month, NT$196 an hour (announced 21 October 2025).\nFrom 1 January 2027: NT$30,900 a month, NT$205 an hour (announced 16 October 2026).'], url: 'https://www.mol.gov.tw/1607/28162/28166/28180/99861/28184/29016/'},
 '@typhoon': {zh: ['勞動部行政指導', '天然災害發生事業單位勞工出勤管理及工資給付要點', '工作地、居住地或上班必經地區停止上班時，勞工未出勤不算曠工或遲到，雇主不得要求補班、改請事假、扣全勤或解僱，工資則「宜」不扣發。'], en: ['Ministry of Labor guideline', 'Attendance and pay during natural disasters', 'When work is suspended where you work, live or must pass through, staying away is not absence or lateness. The employer may not require make-up work or personal leave, cut the attendance bonus or dismiss you. Employers are advised, not required, to keep paying wages.'], url: 'https://laws.mol.gov.tw/FLAW/FLAWDAT0202.aspx?id=FL049533'}
};

// ---------- 工資 ----------
Q('minwage','pay','最低時薪是多少|最低工資多少錢|基本工資多少|現在時薪最低多少|明年最低工資|2027最低工資|2026最低工資|最低薪資|打工時薪多少才合法|法定最低薪水','What is the minimum wage|minimum hourly wage|minimum monthly salary|lowest legal pay|minimum wage 2027|how much is minimum hourly pay in Taiwan',
[AFTER27 ? '目前最低工資是每月 30,900 元、每小時 205 元。' : '目前最低工資是每月 29,500 元、每小時 196 元。2027 年 1 月 1 日起調為每月 30,900 元、每小時 205 元。','依最低工資法第5條，雙方議定的工資不得低於最低工資；約定得比較低時，就直接以最低工資計算。加班費不能算進來湊到最低工資。',['看薪資單上的正常工時工資，不要把加班費算進去比較。','低於最低工資時，可以請雇主補足差額，或向地方勞工局申訴。']],
[AFTER27 ? 'The minimum wage is NT$30,900 a month or NT$205 an hour.' : 'The minimum wage is NT$29,500 a month or NT$196 an hour. It rises to NT$30,900 a month and NT$205 an hour on 1 January 2027.','Under Article 5 of the Minimum Wage Act, agreed wages may not be lower than the minimum wage. If they are, the minimum wage applies instead. Overtime pay cannot be counted towards it.',['Compare the wage for normal hours on your payslip, without overtime.','If you are paid less, ask the employer for the difference or complain to the local labor bureau.']],
'@minwage MW-5 MW-4 LR-11','mw');
Q('paylate','pay','老闆一直拖欠薪水怎麼辦|公司沒發薪水|薪水晚發|欠薪|老闆一直欠薪，我可以直接不幹嗎|拖欠薪水我可以直接離職嗎|公司不付薪水|薪水被拖欠','What can I do if my boss has not paid me|My boss has not paid me|unpaid wages|salary is late|employer owes me wages|can I quit because I was not paid|company refuses to pay salary',
['可以。雇主不依約給付工資時，您可以不經預告終止契約，並請求積欠的工資和資遣費。','勞動基準法第14條把「雇主不依勞動契約給付工作報酬」列為勞工可以立即離職的事由，並準用資遣費規定。依第27條，主管機關也可以限期命雇主給付。',['保留薪資單、出勤紀錄、轉帳紀錄和催討的訊息。','離職時以書面寫明是依第14條終止契約，不要只寫自願離職。','公司歇業、清算或破產時，可依第28條向積欠工資墊償基金申請。']],
['Yes. If your employer does not pay as agreed, you may end the contract without notice and claim the unpaid wages and severance pay.','Article 14 of the Labor Standards Act lists failure to pay agreed wages as a ground for leaving at once, with severance pay. Under Article 27 the authority can order the employer to pay by a deadline.',['Keep payslips, attendance records, bank records and messages asking for payment.','State in writing that you are ending the contract under Article 14. Do not just write that you resigned.','If the company has closed, is in liquidation or is bankrupt, Article 28 provides a wage arrears fund.']],
'L-14 L-27 L-28 L-22');
Q('deduct','pay','老闆說扣一個月薪水當違約金可以嗎|公司可以扣我薪水嗎|扣薪水當違約金|做錯事被扣錢|打破東西要賠錢從薪水扣|遲到扣薪水|預扣工資|公司亂扣錢','Can my employer deduct money from my pay|wage deduction as a penalty|fined by my boss|deduct salary for damage|pay docked for being late|withhold wages as compensation',
['不可以。雇主不能預扣工資當作違約金或賠償費用。','依勞動基準法第26條，雇主不得預扣勞工工資作為違約金或賠償費用；第22條也規定工資應全額直接給付。真的有損害時，雇主要另外請求賠償，不能自己從薪水扣。',['請公司以書面說明扣款的項目、金額和依據。','遲到沒有工作的時間可以不給薪，但扣的錢不應超過那段時間的工資。']],
['No. An employer may not withhold wages in advance as a penalty or as compensation.','Article 26 of the Labor Standards Act bans withholding wages as penalties or damages, and Article 22 requires wages to be paid in full and directly. If there is real damage, the employer must claim it separately.',['Ask the company to explain each deduction, its amount and its basis in writing.','Time not worked because you were late can go unpaid, but the deduction should not exceed the wage for that time.']],
'L-26 L-22');
Q('payslip','pay','薪水多久要發一次，要不要給薪資單|公司要給薪資單嗎|薪資明細|發薪日|薪水可以一個月發一次嗎|工資清冊','How often must wages be paid|does my employer have to give me a payslip|pay slip|payday|wage statement',
['雇主要提供薪資明細。工資原則上每月至少定期發兩次，雙方有約定或按月預付時，可以每月發一次。','勞動基準法第23條規定了發薪次數和工資計算明細，工資清冊要保存五年。明細應寫出議定工資總額、各項目金額、扣除項目和實際發給的金額。',['沒有收到薪資單時，可以要求紙本或可列印的電子檔。']],
['Yes, the employer must give you an itemised wage statement. Wages are paid at least twice a month unless you agree otherwise or are paid monthly in advance.','Article 23 of the Labor Standards Act covers pay frequency and the itemised statement, and wage records must be kept for five years. The statement shows the agreed total, each item, deductions and the amount paid.',['If you have no payslip, ask for a paper copy or a printable file.']],
'L-23 LR-14-1');
Q('paycut','pay','公司可以減薪嗎|老闆要降我薪水|片面減薪|沒經過同意減薪|被降薪怎麼辦','Can my employer cut my pay|salary reduction without consent|pay cut|lower my wages',
['雇主不能自己決定減薪，要經過您同意，而且減薪後仍不得低於最低工資。','勞動基準法第21條規定工資由勞雇雙方議定，第22條規定工資應全額給付。沒有同意就少發，屬於工資沒有全額給付。',['不同意時，請用訊息或書面表示，不要沉默帶過。','已經少發的部分可以請求補發，也可以向地方勞工局申請調解。']],
['Your employer cannot cut your pay alone. You must agree, and the new wage still cannot be lower than the minimum wage.','Article 21 of the Labor Standards Act says wages are agreed by both sides, and Article 22 requires full payment. Paying less without consent means wages were not paid in full.',['If you disagree, say so in writing or by message.','You can claim the shortfall and ask the local labor bureau for mediation.']],
'L-21 L-22 MW-5');
Q('bonus','pay','公司一定要發年終獎金嗎|年終獎金|沒發年終合法嗎|三節獎金|全勤獎金算工資嗎','Is a year-end bonus required|annual bonus|year end bonus not paid|is a bonus part of wages',
['法律沒有規定年終獎金的固定金額。公司年度結算有盈餘時，應對全年工作無過失的勞工給予獎金或分配紅利。','依據是勞動基準法第29條。勞動契約或工作規則如果寫明保障年終或固定月數，公司就要照約定給。施行細則第10條把年終獎金和三節節金列為非經常性給與，通常不算工資。',['先看勞動契約、錄取通知和工作規則有沒有寫到獎金。']],
['The law sets no fixed year-end bonus. If the company makes a profit after its annual settlement, it should give a bonus or a share of profit to workers who worked the whole year without fault.','This is Article 29 of the Labor Standards Act. If your contract or the work rules guarantee a bonus, the company must pay it. Article 10 of the Enforcement Rules treats year-end and festival bonuses as non-regular payments, so they are usually not wages.',['Check your contract, offer letter and work rules for any bonus promise.']],
'L-29 LR-10');

// ---------- 工時加班 ----------
Q('overtime','time','平日加班費怎麼算|加班費怎麼算|平日加班兩小時以上的加班費怎麼算|加班費倍數|加班沒給加班費|公司不給加班費|加班錢怎麼計算','How is overtime pay calculated|overtime rate on weekdays|no overtime pay|overtime pay|my boss does not pay overtime',
['平日加班前 2 小時，每小時至少給平日時薪的 1 又 1/3 倍；第 3、4 小時至少給 1 又 2/3 倍。','依據是勞動基準法第24條。月薪制的平日時薪通常用月薪除以 30 再除以 8 計算。',['到「權益試算」輸入月薪和時數，就能算出金額。','自己記下每天的上下班時間，並保留打卡或訊息紀錄。']],
['For the first 2 hours of weekday overtime you get at least 1⅓ times your hourly wage. For the 3rd and 4th hours you get at least 1⅔ times.','This is Article 24 of the Labor Standards Act. For monthly pay, the hourly wage is usually the monthly wage divided by 30 and then by 8.',['Enter your wage and hours in the calculator to see the amount.','Write down your start and finish times each day and keep clock-in records or messages.']],
'L-24 LR-20-1',[['前 2 小時','First 2 hours','× 1⅓'],['第 3、4 小時','Hours 3 and 4','× 1⅔']]);
Q('restday','time','休息日出勤工資要怎麼給|我週六被叫去上班，加班費怎麼算|週六上班加班費|禮拜六加班|休息日加班費|老闆要我週六加班','How is work on a rest day paid|Saturday work pay|pay for working on a rest day|my boss asked me to work on Saturday|rest day overtime|weekend overtime pay',
['休息日工作，前 2 小時每小時另外加給 1 又 1/3 倍時薪，第 3 到第 8 小時另外加給 1 又 2/3 倍。','依據是勞動基準法第24條第2項。月薪制原本的月薪已經包含休息日工資，這裡算的是要另外再給的錢。休息日工作的時數也會計入每月加班上限。',['先確認週六在班表上是休息日、例假還是工作日，三種算法不同。','出勤要經您同意，也可以在雇主同意下選擇補休。']],
['For work on a rest day, you get an extra 1⅓ times your hourly wage for the first 2 hours, and an extra 1⅔ times for hours 3 to 8.','This is Article 24, paragraph 2 of the Labor Standards Act. Monthly pay already includes the rest day, so this is paid on top. These hours also count towards the monthly overtime limit.',['Check whether Saturday is your rest day, regular day off or a working day. The rules differ.','Your consent is needed. With the employer’s agreement you can take time off instead.']],
'L-24 L-36 L-39',[['前 2 小時另加','First 2 hours, extra','× 1⅓'],['第 3 至 8 小時另加','Hours 3 to 8, extra','× 1⅔']]);
Q('sunday','time','一例一休是什麼意思|例假可以上班嗎|例假日出勤|星期日上班|七休一|連續上班七天|可以連上幾天班|做六休一','Can I be asked to work on my regular day off|What is a regular day off|one fixed day off|working seven days in a row|how many days in a row can I work',
['每 7 天要有 2 天休息，一天是例假，一天是休息日。例假除了天災、事變或突發事件，雇主不能要求上班，就算您同意也不行。','依據是勞動基準法第36條。因第40條的特殊情形在例假出勤時，工資要加倍，事後還要補假。部分指定行業可以在 7 天的週期內調整例假。',['班表應標明哪一天是例假、哪一天是休息日。','公司排連續 7 天以上的班時，可以向地方勞工局詢問或申訴。']],
['In every 7 days you must have 2 days off: one regular day off and one rest day. You cannot be asked to work on the regular day off, even with your consent, except for natural disasters, accidents or emergencies.','This is Article 36 of the Labor Standards Act. If you work on it under the exceptions in Article 40, wages are doubled and a day off must follow. Some designated industries may move the day within the 7-day period.',['Your schedule should show which day is the regular day off and which is the rest day.','If you are scheduled for 7 or more days in a row, ask or complain to the local labor bureau.']],
'L-36 L-40 L-39');
Q('hours','time','一天最多可以工作幾個小時|每週正常工時上限|加班上限|一個月最多加班幾小時|工時上限|超時工作|每天工作12小時合法嗎','How many hours can I work a day|maximum working hours|overtime limit per month|legal working hours per week|12 hour workday',
['正常工時每天 8 小時、每週 40 小時。加上加班，一天最多 12 小時，加班一個月最多 46 小時。','依據是勞動基準法第30條和第32條。經工會或勞資會議同意，加班上限可以調到單月 54 小時，但每 3 個月不得超過 138 小時。',['自己記錄每天的實際工時。','您有權向公司申請出勤紀錄的副本，公司不能拒絕。']],
['Normal hours are 8 a day and 40 a week. With overtime the limit is 12 hours a day, and overtime is limited to 46 hours a month.','These limits are in Articles 30 and 32 of the Labor Standards Act. With the consent of the union or a labor-management meeting, overtime can reach 54 hours in a month but not more than 138 hours in 3 months.',['Keep your own record of hours actually worked.','You may ask for a copy of your attendance records, and the employer cannot refuse.']],
'L-30 L-32',[['一天含加班','Per day, with overtime','12 小時|12 hours'],['每月加班','Overtime per month','46 小時|46 hours']]);
Q('break','time','連續上班五個小時都沒休息合法嗎|休息時間多久|中午休息時間|工作幾小時要休息|沒有休息時間','How long is my break|no break at work|rest break after four hours|lunch break law|working five hours without a break',
['不合法，除非屬於輪班、連續性或緊急性工作。連續工作 4 小時，至少要有 30 分鐘休息。','依據是勞動基準法第35條。輪班制、連續性或緊急性的工作，雇主可以在工作時間內另外安排休息，但不能取消。',['休息時間如果還要待命或接電話，請記下來，可能要算工作時間。']],
['It is not legal unless the work is in shifts, continuous or urgent. After 4 hours of work in a row you must have a break of at least 30 minutes.','This is Article 35 of the Labor Standards Act. For shift, continuous or urgent work the employer can arrange the break at another time during working hours, but cannot remove it.',['If you must stay on call or answer phones during breaks, write it down. It may count as working time.']],
'L-35');
Q('shift','time','輪班換班中間要休息多久|輪班間隔|大夜接早班|花花班|換班休息11小時','How much rest must I have between shifts|rest between shifts|shift change interval|night shift then morning shift|eleven hours between shifts',
['輪班制更換班次時，中間至少要連續休息 11 小時。','依據是勞動基準法第34條。經主管機關公告的特殊情形可以縮短，但不得少於連續 8 小時，而且要經工會或勞資會議同意。',['把班表拍照留存，計算下班到下次上班的實際間隔。']],
['When shifts change, you must have at least 11 hours of rest in a row.','This is Article 34 of the Labor Standards Act. In specially announced cases it can be shortened to no less than 8 hours in a row, with the consent of the union or a labor-management meeting.',['Keep a photo of your schedule and check the real gap between shifts.']],
'L-34',[['換班間隔','Between shifts','11 小時|11 hours']]);
Q('comp','time','加班可以換補休嗎，沒休完怎麼辦|加班補休|補休過期|公司強制補休不給加班費|補休怎麼算','Can I take time off instead of overtime pay|compensatory leave|comp time expired|employer forces time off instead of overtime pay',
['可以，但要由您自己選擇，雇主也要同意。1 小時加班換 1 小時補休，期限到了沒休完，公司要補發加班費。','依據是勞動基準法第32-1條。公司不能規定加班一律只能補休。沒休完的時數要用加班當天的標準計算工資。',['換補休前，先確認補休期限並留下紀錄。']],
['Yes, if you choose it and the employer agrees. One hour of overtime gives one hour off. Any hours left when the period ends must be paid as overtime.','This is Article 32-1 of the Labor Standards Act. The company cannot rule that overtime is always exchanged for time off. Unused hours are paid at the rate for the day you worked.',['Confirm the deadline for using the time off and keep a record.']],
'L-32-1 L-24');
Q('refuseot','time','可以拒絕加班嗎|公司強迫加班|不想加班|被強制加班|責任制要加班嗎|責任制合法嗎','Can I refuse overtime|forced overtime|employer forces me to work overtime|is there an exempt system',
['可以。因健康或其他正當理由不能加班時，雇主不能強制。公司也不能自己宣布責任制就不給加班費。','依據是勞動基準法第42條。一般所稱的責任制只適用於第84-1條所列、經主管機關公告的工作者，而且要有書面約定並報請核備。',['用訊息說明不能加班的理由，並留下紀錄。','被說是責任制時，可以請公司出示核備文件。']],
['Yes. If you cannot work overtime for health or other proper reasons, the employer may not force you. A company also cannot simply call a job exempt and stop paying overtime.','This is Article 42 of the Labor Standards Act. The exempt system applies only to officially announced jobs under Article 84-1, with a written agreement filed with the authority.',['Explain by message why you cannot work overtime and keep it.','If you are told your job is exempt, ask to see the filed agreement.']],
'L-42 L-84-1 L-32');
Q('night','time','女生可以上夜班嗎|懷孕可以上大夜班嗎|夜間工作規定|晚上十點後上班|懷孕上夜班','Can women work at night|night work while pregnant|working after 10 pm',
['懷孕或哺乳期間的女性勞工，不得在晚上 10 點到早上 6 點工作。','條文是勞動基準法第49條。第49條第1項對一般女性夜間工作的限制，司法院釋字第807號已在 2021 年宣告失效；懷孕和哺乳期間的保護仍然適用。勞工因健康或正當理由不能上夜班時，雇主也不能強制。',['懷孕時可以用書面請公司調整班別。','懷孕期間如果有較輕鬆的工作，依第51條可以申請改調，雇主不能拒絕或減薪。']],
['Workers who are pregnant or breastfeeding may not work between 10 pm and 6 am.','The rule is in Article 49 of the Labor Standards Act. The general limit on women’s night work in its first paragraph lost effect in 2021 under Judicial Yuan Interpretation No. 807, but protection during pregnancy and breastfeeding still applies. No one may be forced to work nights if health or another proper reason prevents it.',['If you are pregnant, ask in writing for a different shift.','Under Article 51 you may ask for lighter work during pregnancy. The employer cannot refuse or cut your pay.']],
'L-49 L-51');

// ---------- 休假請假 ----------
Q('annual','leave','我工作滿三年，特休有幾天|特休有幾天|特別休假天數|做滿一年有幾天特休|年假幾天|工作半年特休|特休怎麼算','How many days of annual leave do I get|annual leave days|paid vacation days|annual leave after one year|annual leave after three years',
['特休依年資計算：滿半年 3 天，滿 1 年 7 天，滿 2 年 10 天，滿 3 年 14 天，滿 5 年 15 天，滿 10 年起每年多 1 天，最多 30 天。','依據是勞動基準法第38條。休假日期由勞工排定，公司有急迫需求時可以協商，但不能自己指定。',['確認公司用到職日還是曆年計算特休年度。']],
['Annual leave depends on service: 3 days after 6 months, 7 after 1 year, 10 after 2 years, 14 after 3 years, 15 after 5 years, then 1 more each year from the 10th, up to 30.','This is Article 38 of the Labor Standards Act. You choose the dates. The company can discuss them with you if it has an urgent need, but cannot set them alone.',['Check whether the company counts the leave year from your start date or the calendar year.']],
'L-38 LR-24');
Q('unusedleave','leave','特休沒休完公司要給錢嗎|特休未休工資|特休可以折現嗎|特休過期|離職特休沒休完|特休遞延','Is unused annual leave paid|unused vacation pay|annual leave cash out|carry over annual leave',
['要。年度結束或離職時沒休完的特休，雇主要折算工資發給。','依據是勞動基準法第38條第4項。年度結束時，雙方可以協商延到下一年，但再沒休完仍要發工資。一天的工資用最近一個月的正常工時工資除以 30 計算。',['核對薪資單上剩餘的特休天數和金額。','年度終結的特休工資，應在約定發薪日或年度終結後 30 天內發給。']],
['Yes. Annual leave not used by the end of the leave year, or when you leave the job, must be paid out.','This is Article 38, paragraph 4 of the Labor Standards Act. At year end both sides may agree to carry it over, but it must still be paid if unused after that. One day is your latest monthly wage for normal hours divided by 30.',['Check the remaining days and the amount on your payslip.','At year end it is due on the agreed payday or within 30 days.']],
'L-38 LR-24-1');
Q('sick','leave','生病請病假薪水怎麼算|病假幾天|請病假會扣薪嗎|病假扣全勤|普通傷病假|請病假被刁難|病假薪水','How is sick leave paid|sick leave days|half pay sick leave|does sick leave affect attendance bonus|sick leave',
['沒住院的病假一年最多 30 天，這 30 天內工資發一半。一年內請病假不超過 10 天，雇主不得因此給您不利處分。','依據是勞工請假規則第4條和第9-1條。依第9條，病假扣全勤獎金只能按請假天數的比例扣，不能請一天就全部扣光。',['保留就診證明或收據，公司可以要求提出證明。','被扣光全勤時，可以引用第9條要求補發。']],
['Without hospitalisation you can take up to 30 days of sick leave a year at half pay. If you take no more than 10 days in a year, the employer may not treat you unfavourably because of it.','This is in Articles 4 and 9-1 of the Regulations of Leave-Taking by Workers. Under Article 9, the attendance bonus can only be reduced in proportion to the days of sick leave.',['Keep medical proof, because the employer may ask for it.','If you lose the whole attendance bonus, cite Article 9 and ask for the difference.']],
'LV-4 LV-9 LV-9-1 LV-10',[['沒住院','Not in hospital','30 天|30 days'],['工資','Pay','一半|Half']]);
Q('personal','leave','事假可以請幾天|事假有薪水嗎|請事假扣薪|家庭照顧假幾天|小孩生病可以請什麼假|照顧家人請假','How many days of personal leave can I take|personal leave days|unpaid personal leave|family care leave|leave to look after a sick child',
['事假一年最多 14 天，沒有工資。家人生病、打預防針或有重大事故時，可以請家庭照顧假，一年 7 天，併入事假計算。','依據是勞工請假規則第7條和性別平等工作法第20條。為照顧家人請的事假可以用小時請，雇主不得因此扣全勤獎金。',['請假時寫明是家庭照顧假，雇主不能拒絕。']],
['You can take up to 14 days of unpaid personal leave a year. Family care leave for a relative’s vaccination, serious illness or other major event is 7 days a year and counts as part of personal leave.','This is Article 7 of the Regulations of Leave-Taking by Workers and Article 20 of the Gender Equality in Employment Act. Personal leave to care for family can be taken by the hour and may not affect the attendance bonus.',['State that it is family care leave. The employer may not refuse it.']],
'LV-7 GE-20 LV-9 GE-21',[['事假','Personal leave','14 天|14 days'],['家庭照顧假','Family care leave','7 天|7 days']]);
Q('marriage','leave','婚假幾天|結婚可以請幾天假|婚假有薪水嗎','How many days of marriage leave do I get|marriage leave days|wedding leave|how many days off when I get married',
['婚假有 14 天，工資照給。','依據是勞工請假規則第2條。第9條也規定，請婚假不得影響全勤獎金。',['提早告知公司日期，並準備結婚登記證明。']],
['You get 14 days of marriage leave with full pay.','This is Article 2 of the Regulations of Leave-Taking by Workers. Under Article 9, it may not affect your attendance bonus.',['Tell the company the dates early and have proof of marriage registration ready.']],
'LV-2 LV-9',[['婚假','Marriage leave','14 天|14 days']]);
Q('funeral','leave','喪假幾天|家人過世可以請幾天假|祖父母過世喪假|喪假有薪水嗎','How many days of bereavement leave do I get|bereavement leave days|funeral leave|time off when a family member dies',
['父母或配偶過世 8 天；祖父母、子女或配偶的父母過世 6 天；曾祖父母、兄弟姊妹或配偶的祖父母過世 3 天，工資照給。','依據是勞工請假規則第3條，養父母和繼父母也包含在內。第9條規定，請喪假不得影響全勤獎金。',['可以和公司討論是否分次請假，並準備訃聞或證明文件。']],
['You get 8 days for a parent or spouse, 6 days for a grandparent, child or parent-in-law, and 3 days for a great-grandparent, sibling or your spouse’s grandparent, all with full pay.','This is Article 3 of the Regulations of Leave-Taking by Workers, which also covers adoptive and step-parents. Under Article 9, it may not affect your attendance bonus.',['Ask the company whether the days can be split, and have proof ready.']],
'LV-3 LV-9');
Q('holiday','leave','國定假日有哪些|國定假日有幾天|國定假日上班薪水怎麼算|國定假日加班費|勞動節上班|過年上班薪水|國定假日遇到週末要補假嗎','Which days are national holidays|pay for working on a national holiday|holiday pay|working on Labor Day|Lunar New Year pay|how many public holidays',
['國定假日一年 16 天，要放假而且工資照給。您同意在當天上班，工資要加倍發給。','日期依紀念日及節日實施條例第4條和第6條，原住民族歲時祭儀另外放假 3 天。勞動基準法第39條規定工資加倍，月薪制通常是當天另外再給一天工資。遇到例假或休息日要補假。',['國定假日可以和其他工作日對調，但要經您同意。']],
['There are 16 national holidays a year, with pay. If you agree to work on one, the wage for that day is doubled.','The dates are in Articles 4 and 6 of the Enforcement Act for Memorial Days and Festivals. Indigenous people have 3 more days for their ceremonies. Article 39 of the Labor Standards Act doubles the pay, which for monthly pay usually means one extra day’s wage. A holiday that falls on a day off is made up on another day.',['A holiday can be swapped with another working day only if you agree.']],
'HD-4 HD-6 L-37 L-39 LR-23-1',[['一年','Per year','16 天|16 days'],['當天上班','Working that day','× 2']]);
Q('typhoon','leave','颱風天不上班會扣薪水嗎|颱風假有薪水嗎|停班停課公司叫我上班|颱風假算曠工嗎|地震停班','Do I get paid on a typhoon day|typhoon day pay|is a typhoon day paid|do I have to work during a typhoon|work suspended because of typhoon',
['政府宣布停班時，您可以不出勤，公司不能算曠工、扣全勤，也不能要求補班或改請事假。當天工資，勞動部建議不扣發，但沒有強制。','依據是勞動部的「天然災害發生事業單位勞工出勤管理及工資給付要點」。工作地、居住地或上班必經地區，有一個停班就適用。',['先看工作規則或契約，有些公司寫明颱風天照給薪水。','公司要求出勤時，可以請公司提供交通協助，並討論加給工資。']],
['When the government suspends work, you may stay home. The company cannot treat it as absence, cut the attendance bonus, or require make-up work or personal leave. The Ministry of Labor advises employers to keep paying, but this is not mandatory.','This comes from the Ministry of Labor guideline on attendance and pay during natural disasters. It applies if work is suspended where you work, live or must pass through.',['Check the work rules or your contract, because some companies do pay for typhoon days.','If you are asked to come in, ask for transport help and discuss extra pay.']],
'@typhoon');

// ---------- 離職資遣 ----------
Q('layoff','end','公司說業務緊縮要資遣我，合法嗎|業務緊縮資遣|公司虧損可以裁員嗎|什麼情況可以資遣|被裁員|老闆說我不適任要資遣|公司倒閉資遣','Can the company lay me off because business is slow|is my layoff legal|when can an employer lay off workers|made redundant|laid off',
['不一定。業務緊縮是法律允許的資遣事由，但公司要真的有這種情況，並依規定預告和發資遣費。','勞動基準法第11條只允許五種資遣事由：歇業或轉讓、虧損或業務緊縮、不可抗力停工一個月以上、業務性質變更又無法安置、勞工確實不能勝任。沒有真實事由時，資遣可能無效。',['請公司用書面寫明資遣事由和最後工作日。','不要簽自願離職書，否則可能影響資遣費和失業給付。','認為事由不實時，可以向地方勞工局申請調解。']],
['It depends. A business contraction is a legal ground, but it must be real, and the company must give notice and severance pay.','Article 11 of the Labor Standards Act allows layoffs only for closure or transfer, losses or contraction, a stoppage of over one month due to force majeure, a change of business with no suitable job left, or real inability to do the job. Without a true ground the layoff may be invalid.',['Ask the company to state the reason and your last day in writing.','Do not sign a voluntary resignation. It may affect severance pay and unemployment benefits.','If the reason is not true, ask the local labor bureau for mediation.']],
'L-11 L-16 LP-12 L-17');
Q('notice','end','被資遣要提前幾天通知|我做了五年半被資遣，公司要提前幾天講|資遣預告期間|只給我一個禮拜的時間就資遣|沒有預告就資遣|謀職假','How much notice before a layoff|notice period for dismissal|laid off without notice|time off to look for a job',
['工作滿 3 個月未滿 1 年要 10 天前預告，1 年以上未滿 3 年 20 天前，3 年以上 30 天前。沒有預告，公司要給那幾天的工資。','依據是勞動基準法第16條。預告期間您每週可以請最多 2 天的謀職假，工資照給。',['留下收到通知的日期，例如訊息或電子郵件。']],
['The employer must give 10 days’ notice after 3 months of service, 20 days after 1 year and 30 days after 3 years. Without notice, the company must pay wages for those days.','This is Article 16 of the Labor Standards Act. During the notice period you can take up to 2 paid days a week to look for a new job.',['Keep proof of the date you were told, such as a message or email.']],
'L-16');
Q('severance','end','資遣費怎麼算|勞退新制的資遣費怎麼算|資遣費幾個月|公司不給資遣費|資遣費多久要給|被開除有資遣費嗎|我被炒魷魚了，公司要給我錢嗎','How is severance pay calculated|severance pay|company refuses severance|when is severance due|do I get money if I am fired',
['勞退新制每滿一年給半個月平均工資，未滿一年按比例算，最多 6 個月，而且要在離職後 30 天內發給。','依據是勞工退休金條例第12條。平均工資用離職前 6 個月的工資計算。如果是因第12條的重大過失被解僱，或是自己辭職，就沒有資遣費。',['到「權益試算」輸入月薪和年資試算金額。','94 年 7 月以前的舊制年資要另外依勞動基準法第17條計算。']],
['Under the new pension system you get half a month’s average wage for each year of service, pro rata for part years, up to 6 months. It is due within 30 days of leaving.','This is Article 12 of the Labor Pension Act. The average wage is based on your last 6 months. There is no severance pay if you are dismissed for serious fault under Article 12 of the Labor Standards Act, or if you resign.',['Enter your wage and years of service in the calculator.','Service under the old system, before July 2005, is calculated under Article 17 of the Labor Standards Act.']],
'LP-12 L-17 L-2 L-18',[['每滿一年','Per year','0.5 個月|0.5 month'],['上限','Limit','6 個月|6 months']]);
Q('fired','end','公司可以直接開除我嗎|連續曠工幾天可以被開除|無故解僱|被開除|曠職三天|公司突然叫我不用來了|懲戒解僱','Can I be fired without notice|how many days absent before dismissal|dismissed without reason|fired on the spot|Can my boss fire me without notice',
['只有符合法定的重大事由，公司才能不預告就解僱，例如無正當理由連續曠工 3 天，或一個月內曠工 6 天。','依據是勞動基準法第12條，其他事由還有暴行或重大侮辱、違反契約或工作規則情節重大、故意損壞財物等。公司原則上要在知道後 30 天內處理，不能事後一直拿來用。',['請公司用書面說明解僱依據的條款和事實。','不認同時，盡快向地方勞工局申請調解，並表明您願意繼續工作。']],
['Only on serious legal grounds, such as being absent without good reason for 3 days in a row or 6 days in a month.','Article 12 of the Labor Standards Act also covers violence or serious insult, serious breach of the contract or work rules, and deliberate damage. In most cases the employer must act within 30 days of learning about it.',['Ask for the legal ground and the facts in writing.','If you disagree, apply for mediation soon and say that you are willing to keep working.']],
'L-12 L-11 DS-9');
Q('resign','end','做滿三年自己要離職，需要提早多久說|離職要提前幾天|離職預告期|公司不讓我離職|辭職要多久前說|試用期離職要提前嗎|可以馬上離職嗎','How much notice do I give when I resign|resignation notice period|company will not let me resign|can I quit immediately',
['自己離職也要預告：工作滿 3 個月未滿 1 年 10 天前，1 年以上未滿 3 年 20 天前，3 年以上 30 天前。未滿 3 個月，法律沒有規定預告天數。','依據是勞動基準法第15條和第16條。離職只需要通知，不需要公司批准。公司欠薪或違法等第14條的情形，可以不用預告。',['用書面或電子郵件提出，寫明最後工作日。']],
['You also give notice when you resign: 10 days after 3 months of service, 20 days after 1 year and 30 days after 3 years. Under 3 months, the law sets no notice period.','This is in Articles 15 and 16 of the Labor Standards Act. You only need to give notice; the company’s approval is not required. No notice is needed in Article 14 cases, such as unpaid wages.',['Resign in writing or by email and state your last working day.']],
'L-15 L-16 L-14');
Q('certificate','end','公司不肯開離職證明給我怎麼辦|離職證明書|服務證明書|非自願離職證明|公司不給非自願離職證明','What if my employer refuses to give me a certificate of employment|employer refuses certificate of employment|proof of employment|involuntary separation certificate|service certificate',
['公司不能拒絕。離職時您可以請求開立服務證明書。','依據是勞動基準法第19條，不給可以罰 2 萬到 30 萬元。申請失業給付要用離職證明，公司不開時，可以向地方勞工局申請，或經就業服務機構同意用書面說明代替。',['用訊息或存證信函提出請求，留下紀錄。','證明上的離職原因要和事實相符，被資遣不要寫成自願離職。']],
['The company may not refuse. When the contract ends, you can ask for a certificate of service.','This is Article 19 of the Labor Standards Act, with fines of NT$20,000 to NT$300,000. For unemployment benefits you need proof of separation. If the company will not issue it, ask the local labor authority, or explain in writing with the employment service office’s consent.',['Ask by message or registered letter and keep a record.','The reason stated must be true. A layoff should not be recorded as a resignation.']],
'L-19 L-79 EI-25');
Q('lastpay','end','離職後薪水什麼時候給|離職沒拿到最後一個月薪水|離職薪水結清','When do I get my final pay|last salary after leaving|final wages',
['離職時，公司應該立即結清工資。沒休完的特休也要一起折算發給。','依據是勞動基準法施行細則第9條和勞動基準法第38條。公司不能因為交接沒完成就扣住薪水。',['離職前核對工作天數、加班費和剩餘特休。']],
['When the contract ends, the employer must settle your wages at once, including pay for unused annual leave.','This is Article 9 of the Enforcement Rules and Article 38 of the Labor Standards Act. Unfinished handover is not a reason to hold back wages.',['Before you leave, check your working days, overtime and remaining leave.']],
'LR-9 L-38 L-22');
Q('probation','end','試用期可以隨便解僱嗎|試用期有資遣費嗎|試用期薪水可以比較低嗎|試用期有勞保嗎|試用期規定','What are my rights during probation|rules during probation|fired during probation|severance in probation|lower pay during probation|insurance during probation',
['法律沒有另外規定試用期，所以試用期間一樣適用勞動基準法，薪水不得低於最低工資，到職當天就要投保。','勞動基準法沒有試用期條文，解僱仍要有第11條或第12條的事由。因第11條被資遣時，年資再短也要按比例給資遣費，工作滿 3 個月才有預告期間。',['確認契約上的試用期薪水和期滿後的薪水。']],
['The law has no separate rules for probation, so the Labor Standards Act applies in full. Pay cannot be below the minimum wage, and insurance starts on your first day.','Dismissal still needs a ground in Article 11 or 12. If you are laid off under Article 11, severance pay is due pro rata even for short service. The notice period starts after 3 months of service.',['Check the wage during and after probation in your contract.']],
'L-11 L-12 L-16 LP-12 MW-5 LI-11');
Q('mass','end','公司大量解僱有什麼規定|大量解僱規定|公司一次裁很多人|大量裁員要通知嗎|解僱計畫書','What are the rules for mass layoffs|mass redundancy rules|large scale layoffs|company is laying off many people',
['達到大量解僱的人數時，公司要在 60 天前提出解僱計畫書，通知主管機關和勞工，並公告。','依據是大量解僱勞工保護法第2條和第4條。例如員工未滿 30 人的廠場，60 天內解僱超過 10 人就算。計畫書提出後 10 天內，雙方要開始協商。',['詢問公司是否已經通報，並索取解僱計畫書的內容。']],
['When layoffs reach the legal threshold, the company must submit a redundancy plan 60 days ahead, notify the authority and workers, and post it publicly.','This is in Articles 2 and 4 of the Act for Worker Protection of Mass Redundancy. For example, a site with fewer than 30 workers reaches it by dismissing more than 10 within 60 days. Talks must start within 10 days of the plan.',['Ask whether the company has filed the plan and what it says.']],
'MR-2 MR-4 MR-5');

// ---------- 保險退休 ----------
Q('insure','ins','公司沒幫我保勞保怎麼辦|公司沒有幫我投保|沒勞健保怎麼辦|勞保什麼時候要保|五人以下公司要保勞保嗎|打工有勞保嗎|勞保低報|高薪低報','What if my employer did not enrol me in labor insurance|employer did not enrol me in labor insurance|no labor insurance|insurance for part-time workers|company under five employees insurance|insured salary under-reported',
['公司要在您到職當天投保。員工 5 人以上一定要保勞保；不到 5 人的公司可以不保勞保，但仍要保就業保險和職災保險。','依據是勞工保險條例第6條、第11條，就業保險法第5條，以及勞工職業災害保險及保護法第6條、第12條。沒投保或低報薪資造成您的損失，依勞工保險條例第72條要由公司賠償。',['可以用勞保局的網站或 App 查自己的投保紀錄和投保薪資。','發現沒保或低報時，可以向勞保局檢舉。']],
['The company must enrol you on your first day. Labor insurance is mandatory with 5 or more employees. Smaller companies may skip it, but must still provide employment insurance and occupational accident insurance.','See Articles 6 and 11 of the Labor Insurance Act, Article 5 of the Employment Insurance Act, and Articles 6 and 12 of the occupational accident insurance act. Under Article 72 of the Labor Insurance Act, the company must compensate you for losses from non-enrolment or under-reporting.',['Check your record and insured salary on the Bureau of Labor Insurance website or app.','You can report non-enrolment or under-reporting to the Bureau.']],
'LI-6 LI-11 LI-72 EI-5 OA-6 OA-12');
Q('pension6','ins','雇主每月要幫我提繳多少勞退|勞退6%|公司沒提勞退|勞退新制|勞退可以從薪水扣嗎|退休金提撥','How much pension must my employer pay|6 percent labor pension|employer did not contribute to pension|pension deducted from salary',
['雇主每月至少要提繳您工資的 6% 到個人退休金專戶，而且不能從您的薪水裡扣。','依據是勞工退休金條例第6條和第14條。沒有提繳或提繳不足造成損失時，可以依第31條請求賠償，期限是離職後 5 年內。',['到勞保局網站查詢每月提繳金額。']],
['The employer must pay at least 6% of your monthly wage into your individual pension account, and may not take it from your salary.','This is in Articles 6 and 14 of the Labor Pension Act. If contributions are missing or too low, you can claim damages under Article 31 within 5 years of leaving the job.',['Check the monthly contributions on the Bureau of Labor Insurance website.']],
'LP-14 LP-6 LP-31',[['雇主提繳','Employer pays','6%']]);
Q('voluntary','ins','自己也可以多存勞退嗎，有沒有節稅|勞退自提|自願提繳|自提6%好處','Can I add to my own pension|voluntary pension contribution|tax benefit of pension contribution',
['可以。您可以自願提繳每月工資 6% 以內的金額，這部分不計入當年度薪資所得課稅。','依據是勞工退休金條例第14條第3項。錢會進入您自己的專戶，年滿 60 歲才能請領。',['向公司人資提出自願提繳的比例就可以辦理。']],
['Yes. You can contribute up to 6% of your monthly wage, and that amount is not counted as taxable salary for the year.','This is Article 14, paragraph 3 of the Labor Pension Act. The money goes into your own account and can be claimed from age 60.',['Tell your HR department the percentage you want to contribute.']],
'LP-14 LP-24',[['最高','Up to','6%']]);
Q('pensionage','ins','幾歲可以領勞退|勞退什麼時候可以領|月退還是一次領|退休金怎麼領|60歲領勞退','When can I claim my labor pension|pension age|monthly pension or lump sum',
['勞退新制年滿 60 歲就可以請領。提繳年資滿 15 年可以選月領或一次領，未滿 15 年只能一次領。','依據是勞工退休金條例第24條。離職不影響專戶裡的錢，換公司也會繼續累積。',['勞保老年年金是另外一筆錢，請領年齡和條件不同。']],
['You can claim the labor pension from age 60. With 15 or more years of contributions you can choose monthly payments or a lump sum; with less, only a lump sum.','This is Article 24 of the Labor Pension Act. Changing jobs does not affect the money in your account.',['The old-age benefit from labor insurance is separate, with different age rules.']],
'LP-24 LP-28',[['請領年齡','Claim age','60 歲|60']]);
Q('oldage','ins','勞保年金幾歲可以領|勞保老年給付|勞保退休年齡|勞保可以提前領嗎|勞保年資15年','At what age can I claim the labor insurance pension|labor insurance old-age pension age|old-age benefit|claim labor insurance pension early',
['勞保老年年金的法定請領年齡，2026 年起是 65 歲，保險年資要滿 15 年。未滿 15 年則領一次金。','依勞工保險條例第58條，請領年齡從 60 歲逐步提高到 65 歲。第58-2條規定，年資滿 15 年的人可以提前最多 5 年請領，每提前一年少 4%；延後每年多 4%，最多 20%。',['到勞保局網站試算不同請領年齡的金額。']],
['Since 2026 the statutory age for the labor insurance old-age pension is 65, with at least 15 years of coverage. With less you receive a lump sum.','Article 58 of the Labor Insurance Act raised the age step by step from 60 to 65. Under Article 58-2, people with 15 years of coverage can claim up to 5 years early with 4% less for each year, or later with 4% more each year, up to 20%.',['Use the Bureau of Labor Insurance website to compare claim ages.']],
'LI-58 LI-58-2',[['請領年齡','Claim age','65 歲|65'],['保險年資','Coverage','15 年|15 years']]);
Q('unemployment','ins','失業可以領多少錢|失業給付怎麼申請|被資遣可以領失業補助嗎|失業給付條件|失業給付領幾個月|自願離職可以領失業給付嗎','Who can get unemployment benefits|unemployment benefits|how to apply for unemployment benefits|how much is unemployment benefit|can I get unemployment benefit if I resign',
['非自願離職可以請領，金額是離職前 6 個月平均月投保薪資的 60%，最長 6 個月。年滿 45 歲或有身心障礙證明的人最長 9 個月。','依就業保險法第11條，離職前 3 年內保險年資要滿 1 年，並到公立就業服務機構辦理求職登記。自己辭職原則上不能領。依第19-1條，扶養無收入的家人每人加 10%，最多 20%。',['離職後 2 年內，帶離職證明和身分證到就業服務站辦理。','每個月要親自辦理失業再認定，並提出至少 2 次求職紀錄。']],
['If you lost your job involuntarily, you can receive 60% of your average insured monthly salary over the last 6 months, for up to 6 months. It is up to 9 months if you are 45 or older or have a disability certificate.','Under Article 11 of the Employment Insurance Act you need 1 year of coverage in the last 3 years and must register at a public employment office. People who resign usually do not qualify. Article 19-1 adds 10% for each dependant without income, up to 20%.',['Apply within 2 years of leaving, with proof of separation and your ID.','Each month you must confirm your status in person and show at least 2 job applications.']],
'EI-11 EI-16 EI-19-1 EI-25 EI-30',[['每月','Per month','60%'],['最長','Up to','6 個月|6 months']]);
Q('retire','ins','公司可以強迫我退休嗎|強制退休年齡|舊制退休金怎麼算|自請退休條件|65歲退休','Can my employer force me to retire|mandatory retirement age|old system pension|voluntary retirement conditions',
['未滿 65 歲，公司不能強制您退休，除非是身心障礙不堪勝任工作。65 歲以後也可以由雙方協商延後。','依據是勞動基準法第54條。勞工自己申請退休的條件在第53條：工作 15 年以上且滿 55 歲、工作 25 年以上，或工作 10 年以上且滿 60 歲。舊制退休金依第55條計算。',['只有新制年資的人，退休金從個人專戶請領，不受公司退休條件影響。']],
['The company cannot force you to retire before 65 unless a disability makes you unable to do the job. After 65, both sides can agree to continue.','This is Article 54 of the Labor Standards Act. Article 53 lets workers retire after 15 years of service at age 55, after 25 years of service, or after 10 years of service at age 60. Old-system pensions follow Article 55.',['If all your service is under the new system, you claim from your own account whatever the company’s rules say.']],
'L-54 L-53 L-55 EL-28',[['強制退休','Forced retirement','65 歲|65']]);

// ---------- 職災安全 ----------
Q('injury','safe','上班受傷怎麼辦|職災可以領什麼|工作受傷薪水怎麼算|職災補償|職業災害公司要賠什麼|公傷假','What can I claim if I am injured at work|injured at work|compensation for a work injury|pay during injury leave|occupational accident benefits|what does the employer pay after an accident',
['公司要給公傷病假，負擔必要的醫療費用，治療期間不能工作時按原領工資補償。職災保險也可以從第 4 天起請領傷病給付。','依據是勞動基準法第59條和勞工職業災害保險及保護法第42條。保險前 2 個月給平均月投保薪資的 100%，第 3 個月起 70%，最長 2 年；雇主可以用保險給付抵充補償。',['立刻就醫並告訴醫師是工作受傷，通知公司並留下照片和證人資料。','受領補償的權利有 2 年期限，離職也不影響。']],
['The employer must give you injury leave, pay necessary medical costs and pay your original wage while you cannot work. Occupational accident insurance also pays from the 4th day.','See Article 59 of the Labor Standards Act and Article 42 of the occupational accident insurance act. The insurance pays 100% of your average insured salary for the first 2 months and 70% after that, for up to 2 years. The employer may offset these payments.',['See a doctor at once, say it happened at work, tell the company, and keep photos and witness details.','The right to compensation lasts 2 years and continues after you leave the job.']],
'L-59 OA-42 LV-6 L-61',[['前 2 個月','First 2 months','100%'],['第 3 個月起','From month 3','70%']]);
Q('commute','safe','上下班途中車禍算職災嗎|通勤職災|騎車上班出車禍|下班路上車禍|通勤車禍可以請公傷假嗎','Is an accident on the way to work an occupational injury|commuting accident|traffic accident after work',
['通常算。在適當時間、從住處往返工作地點的必經路線上發生事故受傷，視為職業傷害。','依據是職業傷病審查準則第4條。依第17條，無照駕駛、酒駕、闖紅燈、行駛路肩、逆向行駛或中途處理非日常必需的私事等情形，不算職業傷害。',['報警並取得事故證明，保留就醫資料和當天班表。']],
['Usually yes. An injury on the normal route between your home and workplace, at a reasonable time, counts as an occupational injury.','This is Article 4 of the examination regulations for occupational injuries. Under Article 17 it does not count if you were driving without a licence, drunk driving, running a red light, illegally using the shoulder, driving the wrong way, or on a private errand that is not a daily necessity.',['Call the police, get the accident report, and keep medical records and your schedule for that day.']],
'OR-4 OR-17 OA-42');
Q('injuryfire','safe','職災期間可以被資遣嗎|受傷治療中被解僱|職災被開除|公傷假期間被資遣','Can I be dismissed while recovering from a work injury|fired during injury leave|laid off after a work accident',
['不可以。職災醫療期間，雇主不得終止契約。','依據是勞動基準法第13條，例外是天災、事變等不可抗力使事業無法繼續，而且要經主管機關核定。治療結束後，職災保護法第67條要求雇主協助恢復原工作或安置適當工作。',['請公司收回解僱通知，並盡快向地方勞工局申訴。']],
['No. The employer may not end the contract while you are being treated for an occupational injury.','This is Article 13 of the Labor Standards Act. The only exception is force majeure that stops the business, approved by the authority. After treatment, Article 67 of the occupational accident act requires the employer to help you return to your job or a suitable one.',['Ask the company to withdraw the dismissal and complain to the local labor bureau soon.']],
'L-13 OA-67 OA-84');
Q('bully','safe','職場霸凌怎麼辦|被主管霸凌|老闆罵人算霸凌嗎|同事排擠|職場霸凌申訴','What can I do about workplace bullying|workplace bullying|bullied by my manager|how to report workplace bullying|boss shouts at me',
['可以向公司提出申訴；行為人是最高負責人時，可以直接向地方主管機關申訴。公司接到申訴後要調查、處理並保護您。','職業安全衛生法第22-1條規定，職場霸凌是利用職務或權勢，超出業務必要的合理範圍，持續用冒犯、威脅、冷落、孤立或侮辱等言行，使人身心受害；情節重大時不以持續發生為必要。向主管機關申訴的期限是行為終了後 3 年內。',['記下時間、地點、內容和在場的人，保留訊息和就醫紀錄。','雇主不得因為您申訴而解僱、降調或減薪。']],
['You can complain to the company. If the person is the top manager or owner, you can go directly to the local authority. The company must investigate, act and protect you.','Article 22-1 of the Occupational Safety and Health Act defines bullying as using position or power, beyond what work reasonably needs, to repeatedly offend, threaten, ignore, isolate or insult someone and harm their health. A serious case need not be repeated. Complaints to the authority must be made within 3 years.',['Write down times, places, words and witnesses, and keep messages and medical records.','The employer may not dismiss, demote or cut the pay of someone who complains.']],
'OS-22-1 OS-22-2 OS-22-3 OS-39');
Q('danger','safe','工作太危險可以拒絕嗎|現場有危險可以離開嗎|公司沒提供安全設備|安全帽護具要自己買嗎|退避權','Can I refuse dangerous work|unsafe workplace|stop work because of danger|employer provides no safety equipment',
['可以。發現有立即危險時，在不危及別人的情況下，您可以自行停止工作並退到安全的地方，再馬上報告主管。','依據是職業安全衛生法第18條，雇主不得因此解僱、調職或扣薪。第6條也要求雇主提供必要的安全衛生設備和措施。',['拍照記錄危險狀況，並用訊息通知主管。','公司不改善時，可以向勞動檢查機構申訴。']],
['Yes. If there is immediate danger, you may stop work and move to a safe place, as long as this does not endanger others. Then report to your supervisor at once.','This is Article 18 of the Occupational Safety and Health Act. The employer may not dismiss, transfer or dock you for it. Article 6 also requires the employer to provide necessary safety equipment and measures.',['Photograph the danger and tell your supervisor by message.','If nothing changes, complain to the labor inspection office.']],
'OS-18 OS-6 OS-39');
Q('checkup','safe','公司要出健康檢查的錢嗎|體檢費用誰付|員工健檢','Who pays for health checks|employee medical exam cost|pre-employment physical',
['在職勞工的定期健康檢查，費用由雇主負擔。','依據是職業安全衛生法第20條。雇主在僱用時要施行體格檢查，對在職勞工要施行一般健康檢查，勞工也有接受檢查的義務。',['多久檢查一次依年齡和作業類別而定，可以詢問公司或 1955。']],
['The employer pays for periodic health checks of current employees.','This is Article 20 of the Occupational Safety and Health Act. Employers must arrange a physical examination when hiring and regular health checks for current workers, and workers must take them.',['How often depends on age and type of work. Ask the company or call 1955.']],
'OS-20');

// ---------- 平等與家庭 ----------
Q('maternity','equal','產假有幾週|產假薪水怎麼算|生小孩可以請幾天假|流產假幾天|產假幾天|產檢假','How long is maternity leave|maternity leave weeks|maternity leave pay|miscarriage leave|prenatal check-up leave',
['現行產假是 8 週，產檢假 7 天。已公布的修法會把產假增為 14 週，但施行日期還沒有公布。','依據是勞動基準法第50條和性別平等工作法第15條。到職滿 6 個月產假工資照給，未滿 6 個月減半。懷孕 3 個月以上流產有 4 週產假。',['產檢假薪資照給，可以分次請。','預產期在 2027 年的人，請留意行政院公告的施行日期。']],
['Maternity leave is currently 8 weeks, with 7 days of prenatal check-up leave. A published amendment will extend it to 14 weeks, but its start date has not been announced.','See Article 50 of the Labor Standards Act and Article 15 of the Gender Equality in Employment Act. Pay is full after 6 months of service and half before that. A miscarriage after 3 months of pregnancy gives 4 weeks.',['Prenatal check-up leave is paid and can be split.','If your baby is due in 2027, watch for the start date announced by the Executive Yuan.']],
'GE-15 L-50',[['現行產假','Now','8 週|8 weeks'],['修法後（未施行）','After the amendment','14 週|14 weeks']]);
Q('paternity','equal','太太要生產，我可以請幾天陪產假|太太生產我可以請幾天陪產假|陪產假幾天|陪產檢假|爸爸請假','How many days of paternity leave do I get|paternity leave days|leave when my wife gives birth|days off for prenatal visits with my wife',
['現行陪產檢及陪產假共 7 天，薪資照給。已公布的修法會增為 14 天，但施行日期還沒有公布。','依據是性別平等工作法第15條。陪產的部分，要在配偶分娩當天和前後合計 15 天內請。',['準備媽媽手冊或出生證明，公司可以要求提出證明。']],
['You currently get 7 paid days in total for prenatal visits and the birth. A published amendment will raise this to 14 days, but its start date has not been announced.','This is Article 15 of the Gender Equality in Employment Act. Days for the birth must be taken within a 15-day period around the delivery date.',['Have the maternity booklet or birth certificate ready, because the employer may ask for proof.']],
'GE-15 GR-7 GE-21',[['現行','Now','7 天|7 days'],['修法後（未施行）','After the amendment','14 天|14 days']]);
Q('parental','equal','小孩三歲前可以申請育嬰留職停薪嗎|育嬰假可以請多久|育嬰留停津貼|育嬰假有薪水嗎|育嬰留停可以請一天嗎|爸爸可以請育嬰假嗎|育嬰假復職','How long is parental leave|parental leave|parental leave allowance|can fathers take parental leave|return to work after parental leave',
['可以。任職滿 6 個月後，每個孩子滿 3 歲前都能申請，最長 2 年，爸爸媽媽都可以。津貼是平均月投保薪資的 60%，每個孩子最多領 6 個月。','依據是性別平等工作法第16條和就業保險法第19-2條。依育嬰留職停薪實施辦法第2條，也可以用「天」為單位申請，合計 30 天內。已公布但未施行的修法，會放寬到孩子 8 歲以下。',['30 天以上的留停要在 10 天前提出。','期滿復職時，雇主原則上不能拒絕。']],
['Yes. After 6 months of service, either parent can take up to 2 years of unpaid leave for each child under 3. The allowance is 60% of your average insured salary for up to 6 months per child.','See Article 16 of the Gender Equality in Employment Act and Article 19-2 of the Employment Insurance Act. Under Article 2 of the implementing regulations you can also take single days, up to 30 in total. A published amendment, not yet in force, will cover children aged 8 and under.',['Apply 10 days ahead for leave of 30 days or more.','The employer generally cannot refuse your return.']],
'GE-16 EI-19-2 PL-2 GE-17',[['最長','Up to','2 年|2 years'],['津貼','Allowance','60%']]);
Q('period','equal','生理假一年可以請幾天|生理假有薪水嗎|生理假扣全勤|生理痛請假','How many days of menstrual leave can I take|menstrual leave days|period leave pay|is menstrual leave paid',
['每個月可以請 1 天生理假，薪水發一半。全年 3 天以內不算病假，超過的併入病假計算。','依據是性別平等工作法第14條。依第21條，雇主不能拒絕，也不能因此扣全勤獎金或影響考績。',['請假時直接寫生理假就可以。']],
['You can take 1 day a month at half pay. The first 3 days in a year do not count as sick leave; the rest do.','This is Article 14 of the Gender Equality in Employment Act. Under Article 21 the employer cannot refuse it, cut the attendance bonus or let it affect your evaluation.',['Simply state menstrual leave on your request.']],
'GE-14 GE-21',[['每月','Per month','1 天|1 day'],['工資','Pay','一半|Half']]);
Q('parentbonus','equal','請產假公司扣我全勤獎金可以嗎|請育嬰假影響考績|請陪產假被扣錢|請假影響升遷','Can the company cut my bonus for maternity leave|parental leave affects my evaluation|punished for taking family leave',
['不可以。請生理假、產假、產檢假、陪產假、育嬰留停或家庭照顧假，雇主不能拒絕，也不能扣全勤或影響考績。','依據是性別平等工作法第21條，違反可以向地方主管機關申訴。',['比較請假前後的薪資單和考績，保留證據。']],
['No. The employer cannot refuse menstrual, maternity, prenatal, paternity, parental or family care leave, or use it to cut the attendance bonus or lower your evaluation.','This is Article 21 of the Gender Equality in Employment Act. You can complain to the local authority.',['Keep payslips and evaluations from before and after the leave.']],
'GE-21 GE-34');
Q('pregnantfire','equal','懷孕被解僱怎麼辦|懷孕歧視|公司因為我懷孕要我離職|結婚就要離職','What if I am fired because I am pregnant|fired because I am pregnant|pregnancy discrimination|asked to resign after pregnancy',
['雇主不能因為結婚、懷孕、分娩或育兒解僱您，這樣的約定或解僱都無效。','依據是性別平等工作法第11條。產假期間，勞動基準法第13條也禁止雇主終止契約。違反第11條可以罰 30 萬到 150 萬元。',['不要簽自願離職書。','向地方主管機關申訴就業歧視，並保留公司說過的話和訊息。']],
['An employer may not dismiss you for marriage, pregnancy, childbirth or childcare. Such a rule or dismissal is invalid.','This is Article 11 of the Gender Equality in Employment Act. Article 13 of the Labor Standards Act also bans dismissal during maternity leave. Breaking Article 11 carries a fine of NT$300,000 to NT$1.5 million.',['Do not sign a voluntary resignation.','File a discrimination complaint with the local authority and keep messages as evidence.']],
'GE-11 GE-38-1 L-13');
Q('nursing','equal','上班可以擠奶嗎|哺乳時間|集乳時間|育兒減少工時|帶小孩可以晚點上班嗎','Can I breastfeed or pump milk at work|breastfeeding time at work|time to pump milk|shorter hours for childcare|flexible hours for parents',
['孩子未滿 2 歲，每天可以有 60 分鐘哺集乳時間，而且算工作時間。孩子未滿 3 歲，30 人以上公司的員工可以請求每天少做 1 小時或調整上下班時間。','依據是性別平等工作法第18條和第19條。加班 1 小時以上，另外多 30 分鐘哺集乳時間。減少工時的那 1 小時沒有工資。',['未滿 30 人的公司，調整工時要和雇主協商同意。']],
['If your child is under 2, you get 60 minutes a day to breastfeed or pump, counted as working time. If your child is under 3 and the employer has 30 or more employees, you can ask to work 1 hour less a day or change your hours.','This is in Articles 18 and 19 of the Gender Equality in Employment Act. Overtime of 1 hour or more adds 30 minutes. The 1-hour reduction is unpaid.',['With fewer than 30 employees, changed hours need the employer’s agreement.']],
'GE-18 GE-19',[['哺集乳時間','Nursing time','60 分鐘|60 minutes']]);
Q('harass','equal','職場性騷擾怎麼辦|被主管性騷擾|性騷擾申訴|公司不處理性騷擾|老闆性騷擾','What can I do about sexual harassment at work|sexual harassment at work|harassed by my boss|how to report sexual harassment|company ignored my harassment complaint',
['先向公司申訴。行為人是最高負責人，或公司不處理、您不服調查結果時，可以直接向地方主管機關申訴。','依據是性別平等工作法第13條和第32-1條。公司知道後要立即採取措施、調查並保護您。向主管機關申訴的期限一般是知道後 2 年內，對方有權勢地位時是 3 年內。',['保留訊息、錄音和證人資料，記下時間地點。','需要陪伴或心理協助時，可以撥 113 保護專線。']],
['Complain to the company first. If the person is the top manager or owner, or if the company does not act or you disagree with its findings, go directly to the local authority.','This is in Articles 13 and 32-1 of the Gender Equality in Employment Act. Once it knows, the company must act at once, investigate and protect you. Complaints to the authority are due within 2 years of knowing, or 3 years if the person has power over you.',['Keep messages, recordings and witness details, with times and places.','For support, you can call the 113 protection hotline.']],
'GE-13 GE-32-1 GE-12 SH-6');
Q('discrim','equal','面試問有沒有結婚可以嗎|就業歧視|求職被歧視|年齡歧視|面試問私人問題|公司說年紀太大不錄取','Can an employer reject me because of age or marriage|job discrimination|age discrimination|interview asks if I am married|rejected because of my age',
['不可以。雇主不能用性別、年齡、婚姻、容貌、身心障礙、星座、血型等理由歧視求職者，也不能要求提供和工作無關的隱私資料。','依據是就業服務法第5條。性別和年齡另外受性別平等工作法第7條、中高齡者及高齡者就業促進法第12條保護。',['保留徵才廣告、面試問題和對話紀錄。','向地方勞工局提出就業歧視申訴。']],
['No. An employer may not discriminate by gender, age, marriage, looks, disability, star sign, blood type and other listed grounds, or ask for private information unrelated to the job.','This is Article 5 of the Employment Service Act. Gender and age are also protected by Article 7 of the Gender Equality in Employment Act and Article 12 of the middle-aged and elderly employment act.',['Keep the job ad, interview questions and messages.','File a discrimination complaint with the local labor bureau.']],
'ES-5 GE-7 EL-12');
Q('equalpay','equal','同工不同酬|男女薪水不同|女生薪水比較低','Must men and women get equal pay|equal pay for equal work|women are paid less|gender pay gap at my company',
['工作或價值相同時，雇主不能因性別或性傾向給不同薪水。','依據是性別平等工作法第10條和勞動基準法第25條。因年資、獎懲、績效等正當理由造成的差異是允許的。',['整理職務內容、年資和績效，再請公司說明差異原因。']],
['For equal work or work of equal value, the employer may not pay differently because of gender or sexual orientation.','This is Article 10 of the Gender Equality in Employment Act and Article 25 of the Labor Standards Act. Differences due to seniority, rewards, performance or other proper reasons are allowed.',['Collect job duties, seniority and performance, then ask for an explanation.']],
'GE-10 L-25');

// ---------- 契約與申訴 ----------
Q('transfer','right','老闆突然把我調去外縣市分店可以嗎|公司要把我調到外縣市，合法嗎|調職合法嗎|被調職|不想調動|換部門減薪','Can my employer transfer me to another city|job transfer without consent|moved to another branch|transfer with lower pay',
['不一定。公司可以調動，但要同時符合法律的五個條件，少一個就可能違法。','依勞動基準法第10-1條，調動要是經營上必須且沒有不當動機，薪水和勞動條件不能變差，工作要是您能勝任的，地點太遠時公司要提供協助，並考量您和家人的生活。',['請公司用書面說明原因、新職務和薪水。','地點太遠時，可以要求交通或住宿協助。']],
['It depends. A transfer is allowed only if it meets all five legal conditions.','Under Article 10-1 of the Labor Standards Act, it must be needed for the business without improper motive, must not worsen pay or conditions, must be work you can do, must come with help if the place is too far, and must consider your and your family’s life.',['Ask for the reason, new duties and pay in writing.','If it is far away, ask for transport or housing support.']],
'L-10-1');
Q('complain','right','怎麼檢舉公司|勞工局申訴|1955|向勞工局檢舉公司會不會被報復|檢舉公司會被知道嗎|匿名檢舉|申訴被報復','How do I report my employer|complaint to the labor bureau|can I be punished for complaining|will my boss know I complained|anonymous complaint',
['可以向雇主、地方勞工局或勞動檢查機構申訴，也可以撥 1955。雇主不能因此解僱、降調或減薪，這樣做無效。','依據是勞動基準法第74條。主管機關要對申訴人的身分保密，並在 60 天內用書面通知處理情形。',['先整理薪資單、出勤紀錄和訊息，寫清楚時間和金額。','申訴時說明您希望身分保密。']],
['You can complain to the employer, the local labor bureau or the labor inspection office, or call 1955. The employer may not dismiss, demote or cut your pay for it, and any such act is invalid.','This is Article 74 of the Labor Standards Act. The authority must keep your identity secret and reply in writing within 60 days.',['Prepare payslips, attendance records and messages with dates and amounts.','Say that you want your identity kept confidential.']],
'L-74 L-79');
Q('mediate','right','勞資爭議調解怎麼申請|和公司談不攏怎麼辦|調解不成立怎麼辦|要告公司|勞資糾紛','How do I apply for mediation|dispute with my employer|mediation failed|sue my employer',
['向您工作所在地的縣市勞工局申請勞資爭議調解。調解不成立時，可以雙方同意交付仲裁，或向法院起訴。','依據是勞資爭議處理法第9條到第11條和第25條。申請書要寫明雙方資料、請求事項和調解方式。',['把請求的項目和金額列成清單。','需要打官司時，可以詢問勞動部的訴訟扶助或法律扶助基金會。']],
['Apply for mediation at the labor bureau of the city or county where you work. If it fails, both sides can agree to arbitration, or you can go to court.','This is in Articles 9 to 11 and 25 of the Act for Settlement of Labor-Management Disputes. The form lists both parties, your claims and the type of mediation.',['List each claim and its amount.','If you need to sue, ask about legal aid from the Ministry of Labor or the Legal Aid Foundation.']],
'DS-9 DS-10 DS-11 DS-25 DS-6');
Q('minservice','right','提早離職要賠訓練費嗎|綁約合法嗎|最低服務年限|離職要付違約金|公司要我賠培訓費','Must I repay training costs if I leave early|minimum service period|bonded contract|penalty for leaving early',
['不一定。公司有出錢做專業技術培訓，或有給合理補償，才能約定最低服務年限；不符合時，約定無效。','依據是勞動基準法第15-1條。約定的期間和金額也要合理。如果不是因為您的原因而提前結束契約，您不用賠。',['請公司提供培訓費用的明細和證明。']],
['It depends. A minimum service period is valid only if the company paid for professional training or gives reasonable compensation. Otherwise it is void.','This is Article 15-1 of the Labor Standards Act. The length and amount must also be reasonable. If the contract ends early for a reason that is not your fault, you owe nothing.',['Ask for an itemised statement and proof of the training costs.']],
'L-15-1');
Q('noncompete','right','競業禁止合法嗎|離職後不能去同業上班|競業條款|競業禁止補償','Is a non-compete clause valid|cannot work for a competitor after leaving|non-compete compensation',
['要符合條件才有效，而且最長 2 年。公司一定要給合理補償，沒有補償的約定無效。','依勞動基準法第9-1條，公司要有應受保護的正當利益，您的職務能接觸營業秘密，限制的期間、地區和範圍要合理，並有合理補償。在職時領的薪水不能算補償。',['檢查條款有沒有寫明補償金額、期間和範圍。']],
['Only under certain conditions, and for no more than 2 years. The company must pay reasonable compensation, or the clause is void.','Under Article 9-1 of the Labor Standards Act, the company needs a proper interest to protect, your job must involve trade secrets, the period, area and scope must be reasonable, and you must be compensated. Wages paid while you worked do not count.',['Check whether the clause states the compensation, period and scope.']],
'L-9-1',[['最長','Up to','2 年|2 years']]);
Q('contract','right','沒簽勞動契約怎麼辦|定期契約可以一直續約嗎|一年一簽合法嗎|約聘|契約工|公司沒給合約','What if I have no written contract|no written employment contract|fixed-term contract renewed every year|contract worker|is a one-year contract legal',
['口頭約定也有效，沒簽書面仍受勞動基準法保護。有繼續性的工作應該是不定期契約，不能用一年一簽規避。','依據是勞動基準法第9條。只有臨時性、短期性、季節性和特定性工作可以簽定期契約。到期後繼續工作而雇主沒有反對，也會視為不定期契約。',['保留錄取通知、班表和薪資紀錄，證明約定的內容。']],
['An oral agreement is valid, and you are protected even without a written contract. Work of a continuing nature should be an indefinite contract, not a one-year contract renewed again and again.','This is Article 9 of the Labor Standards Act. Fixed-term contracts are only for temporary, short-term, seasonal or specific work. If you keep working after the term and the employer does not object, the contract becomes indefinite.',['Keep your offer letter, schedules and pay records as proof of the terms.']],
'L-9 L-10 LR-7');
Q('parttime','right','工讀生有什麼權益|打工有特休嗎|兼職有加班費嗎|部分工時勞工|暑期打工','What rights do part-time workers have|rights of part-time workers|do part-timers get annual leave|student job rights|part-time overtime pay',
['工讀生和兼職也適用勞動基準法，時薪不得低於最低工資，有加班費、特休、勞退 6% 和職災保障。',`最低工資法第5條、勞動基準法第24條和第38條都沒有排除部分工時勞工。目前最低時薪是 ${MIN.h} 元。特休時數通常按工作時間的比例計算。`,['每次上班都記錄時間，並索取薪資單。','到職當天就應該投保，可以用勞保局的 App 查詢。']],
['Part-time and student workers are covered by the Labor Standards Act. They get at least the minimum wage, overtime pay, annual leave, the 6% pension contribution and injury protection.',`Article 5 of the Minimum Wage Act and Articles 24 and 38 of the Labor Standards Act do not exclude part-time workers. The minimum hourly wage is now NT$${MIN.h}. Annual leave hours are usually in proportion to working time.`,['Record your hours every shift and ask for a payslip.','You should be insured from your first day. Check with the Bureau of Labor Insurance app.']],
'MW-5 @minwage L-24 L-38 LP-14 OA-6');
Q('dispatch','right','派遣工有什麼權益|派遣公司欠薪怎麼辦|派遣勞工受傷誰負責|派遣可以簽定期契約嗎|要派公司可以先面試嗎','What rights do dispatch workers have|rights of dispatch workers|temp agency did not pay me|who is responsible when an agency worker is injured|agency worker contract',
['派遣勞工同樣受勞動基準法保護，派遣公司要和您簽不定期契約。派遣公司欠薪，經主管機關處罰或限期給付仍不付時，可以請要派公司給付。','依據是勞動基準法第9條和第22-1條，要派公司應在您請求後 30 天內給付。第63-1條規定，發生職業災害時，兩家公司要連帶負補償責任。第17-1條也禁止要派公司在派遣契約簽訂前先面試或指定人選。',['保留派遣契約、要派公司的出勤紀錄和工作指示。','被要派公司先面試錄取時，可以在開始工作後 90 天內，用書面要求和要派公司訂定勞動契約。']],
['Dispatch workers are protected by the Labor Standards Act, and the agency must give you an indefinite contract. If the agency still does not pay after a penalty or order from the authority, you can claim the wages from the company where you work.','See Articles 9 and 22-1 of the Labor Standards Act; that company must pay within 30 days of your request. Under Article 63-1, both companies are jointly liable for an occupational injury. Article 17-1 also bans the host company from interviewing or choosing you before you sign with the agency.',['Keep your contract, attendance records and instructions from the host company.','If the host company interviewed and chose you first, you can ask it in writing for a contract within 90 days of starting work.']],
'L-17-1 L-22-1 L-63-1 L-9');
Q('nightpay','pay','夜班津貼有規定嗎|輪班津貼|大夜班加給|上夜班薪水要比較多嗎','Is there a night shift allowance|night shift premium|extra pay for night work',
['勞動基準法沒有規定夜班或輪班津貼，有沒有和給多少，要看契約或工作規則。','正常工時內上夜班，法律只要求工資不低於最低工資。超過正常工時的部分，才依勞動基準法第24條計算加班費。公司已經約定給的津貼，就要依第22條全額給付。',['查看勞動契約、錄取通知和工作規則有沒有寫明津貼。']],
['The Labor Standards Act does not require a night or shift allowance. It depends on your contract or the work rules.','For night work within normal hours, the law only requires at least the minimum wage. Overtime pay under Article 24 applies to hours beyond normal hours. Once an allowance is agreed, Article 22 requires it to be paid in full.',['Check your contract, offer letter and work rules for an allowance.']],
'L-21 L-24 L-22 L-70');
Q('child','right','未成年可以打工嗎|幾歲可以打工|國中生打工|16歲打工|童工規定','What is the minimum age to work|minimum age to work|can a 15 year old work|child labor rules|teenagers working part time',
['原則上滿 15 歲才能受僱。15 歲以上未滿 16 歲是童工，每天不得超過 8 小時、每週 40 小時，晚上 8 點到早上 6 點不能工作，例假也不能工作。','依據是勞動基準法第44條到第48條。未滿 18 歲的人都不得從事危險或有害的工作。未滿 15 歲，要國中畢業或經主管機關許可。',['未滿 18 歲受僱時，雇主要有法定代理人同意書和年齡證明。']],
['You generally need to be 15. Workers aged 15 are child workers: at most 8 hours a day and 40 a week, with no work from 8 pm to 6 am or on regular days off.','This is in Articles 44 to 48 of the Labor Standards Act. No one under 18 may do dangerous or harmful work. Under 15, you must have finished junior high school or have official permission.',['For workers under 18, the employer needs a consent letter from a legal guardian and proof of age.']],
'L-44 L-45 L-46 L-47 L-48');
Q('union','right','可以組工會嗎|參加工會被打壓|工會要幾個人|加入工會被解僱','Can we form a union|punished for joining a union|how many people to start a union',
['可以。勞工都有組織和加入工會的權利，發起工會需要 30 人以上連署。雇主不能因此解僱、降調或減薪。','依據是工會法第4條、第11條和第35條。因參加工會受到的解僱、降調或減薪無效。',['受到打壓時，可以向勞動部申請不當勞動行為裁決。']],
['Yes. All workers can form and join unions. Starting one needs at least 30 workers to sign. The employer may not dismiss, demote or cut pay because of it.','This is in Articles 4, 11 and 35 of the Labor Union Act. Dismissal, demotion or a pay cut for union activity is invalid.',['If you are punished, you can ask the Ministry of Labor for a ruling on unfair labor practice.']],
'UN-4 UN-11 UN-35 DS-39');
Q('salaryad','right','徵才薪資面議合法嗎|職缺沒寫薪水|公司扣我的身分證|公司收保證金|求職陷阱|扣留證件','Can a job ad just say salary negotiable|job ad says salary negotiable|employer keeps my ID card|employer asks for a deposit|job scam',
['經常性薪資未達 4 萬元的職缺，要公開揭示或告知薪資範圍，不能只寫面議。雇主也不能扣留身分證件或收保證金。','依據是就業服務法第5條第2項，另外也禁止不實廣告和要求從事違法工作。',['保留徵才頁面的截圖。','被要求交付證件正本、提款卡或付費時，先拒絕並撥 1955 查證。']],
['For jobs paying under NT$40,000 a month, the employer must disclose the pay range, so just writing negotiable is not enough. Employers also may not keep your ID or collect a deposit.','This is Article 5, paragraph 2 of the Employment Service Act, which also bans false job ads and improper work.',['Save screenshots of the job ad.','If you are asked for original documents, bank cards or money, refuse and call 1955.']],
'ES-5');
Q('migrant','right','外籍移工可以工作幾年|移工護照被雇主扣留|外籍勞工權益|移工轉換雇主|外籍看護','What rights do migrant workers have|rights of migrant workers|employer keeps my passport|how long can a migrant worker stay|foreign worker in Taiwan|foreign caregiver',
['雇主不能扣留移工的護照、居留證或財物，也不能指派許可以外的工作。移工在臺工作累計最長 12 年，符合條件的家庭看護工最長 14 年。','依據是就業服務法第57條和第52條。在適用勞動基準法的行業工作時，最低工資和加班費規定與本國勞工相同；家庭看護和幫傭不適用勞動基準法，要看勞動契約。',['1955 專線 24 小時受理，提供中文、英語、越南語、印尼語、泰語等服務。']],
['An employer may not keep a migrant worker’s passport, residence permit or property, or assign work outside the permit. The total stay is up to 12 years, or 14 for qualified home caregivers.','This is in Articles 57 and 52 of the Employment Service Act. In industries covered by the Labor Standards Act, minimum wage and overtime rules are the same as for local workers. Home caregivers and domestic helpers are not covered by it, so check the contract.',['The 1955 hotline is open 24 hours in Chinese, English, Vietnamese, Indonesian, Thai and other languages.']],
'ES-57 ES-52 ES-46');
Q('rules','right','公司規定上班不能看手機，合法嗎|工作規則|公司罰則合法嗎|公司規定合法嗎|上班禁止用手機','Can the company ban phones at work|work rules|is this company rule legal|company policy',
['法規沒有明確規定手機的使用。公司可以訂合理的管理規則，但不能違反法令，也不能用扣薪水當懲罰。','依勞動基準法第70條，30 人以上的公司要訂工作規則，報主管機關核備並公開揭示。違反法令強制規定的規則，依第71條無效。',['請公司提供核備並公開的工作規則。','被扣錢時，可以引用第26條。']],
['The law does not mention phones. A company can set reasonable rules, but they must not break the law or use wage deductions as punishment.','Under Article 70 of the Labor Standards Act, companies with 30 or more workers must file their work rules with the authority and display them. Under Article 71, rules that break mandatory law are void.',['Ask to see the filed work rules.','If money is deducted, cite Article 26.']],
'L-70 L-71 L-26');

// 陳情函稿用的爭點：出現這些字眼時，寫入對應的一點
const ISSUES = [
 [/加班|超時|週六|禮拜六|星期六|假日.*上班/, '依勞動基準法第24條規定，雇主延長勞工工作時間或使勞工於休息日工作者，應依標準加給工資。臺端所述加班未獲給付加班費一節，如屬實，得請求雇主補發。', 'Under Article 24 of the Labor Standards Act, an employer must pay the statutory premium for overtime and rest-day work. If the unpaid overtime you describe is confirmed, you may claim the difference.', 'L-24 L-36'],
 [/欠薪|拖欠|沒.{0,4}發薪|沒.{0,3}給.{0,2}薪|不付薪|薪水.{0,4}沒/, '依勞動基準法第22條及第27條規定，工資應全額直接給付勞工；雇主不按期給付者，主管機關得限期令其給付。臺端所述積欠工資一節，如屬實，得請求雇主給付。', 'Under Articles 22 and 27 of the Labor Standards Act, wages must be paid in full and directly, and the authority may order late wages to be paid by a deadline. If the arrears you describe are confirmed, you may claim them.', 'L-22 L-27'],
 [/違約金|扣.{0,6}(薪|錢|工資)|罰款|賠償/, '依勞動基準法第26條規定，雇主不得預扣勞工工資作為違約金或賠償費用。臺端所述工資遭扣一節，如屬實，雇主應返還該筆工資。', 'Under Article 26 of the Labor Standards Act, an employer may not withhold wages as a penalty or as damages. If the deduction you describe is confirmed, the employer should return the amount.', 'L-26'],
 [/業務緊縮|虧損|歇業|裁員|不適任|不能勝任/, '依勞動基準法第11條規定，雇主須有歇業或轉讓、虧損或業務緊縮、業務性質變更、勞工確不能勝任工作等法定情形，始得預告終止勞動契約。臺端所述資遣事由是否屬實，應由雇主舉證說明。', 'Under Article 11 of the Labor Standards Act, an employer may lay off workers with notice only on statutory grounds such as closure or transfer, losses or business contraction, change of business, or real inability to do the job. The employer should show that the stated reason is true.', 'L-11'],
 [/資遣|預告|一個禮拜|突然.{0,8}(不用來|離職)/, '依勞動基準法第16條規定，雇主資遣勞工應依年資於十日至三十日前預告，未依規定期間預告者，應給付預告期間之工資。臺端所述預告期間不足一節，如屬實，得請求雇主給付。', 'Under Article 16 of the Labor Standards Act, an employer must give 10 to 30 days’ notice depending on service, or pay wages for that period. If the notice you describe was too short, you may claim this pay.', 'L-16'],
 [/資遣費|資遣/, '依勞工退休金條例第12條規定，適用新制年資者，資遣費按工作年資每滿一年發給二分之一個月平均工資，最高以六個月為限，並應於終止契約後三十日內發給。臺端所述未獲發資遣費一節，如屬實，得請求雇主給付。', 'Under Article 12 of the Labor Pension Act, severance pay is half a month’s average wage for each year of service, up to six months, due within 30 days of termination. If it was not paid as you describe, you may claim it.', 'LP-12 L-17'],
 [/開除|解僱|炒魷魚|曠工|曠職/, '依勞動基準法第12條規定，雇主須有法定重大事由，始得不經預告終止勞動契約。臺端所述遭解僱一節，其事由是否符合規定，應依具體事實認定。', 'Under Article 12 of the Labor Standards Act, an employer may dismiss without notice only on serious statutory grounds. Whether your dismissal meets them depends on the facts.', 'L-12'],
 [/特休|特別休假|年假/, '依勞動基準法第38條規定，勞工繼續工作滿一定期間者應給予特別休假，年度終結或契約終止未休之日數，雇主應發給工資。臺端所述特別休假一節，如屬實，得請求雇主依規定給假或發給工資。', 'Under Article 38 of the Labor Standards Act, workers earn annual leave with service, and unused days must be paid at year end or when the contract ends. If your account is confirmed, you may claim the leave or the pay.', 'L-38'],
 [/例假|七天|連續上班|休息日/, '依勞動基準法第36條規定，勞工每七日中應有二日之休息，其中一日為例假，一日為休息日。臺端所述休假安排一節，如屬實，雇主應依規定調整。', 'Under Article 36 of the Labor Standards Act, workers must have two days off in every seven: one regular day off and one rest day. If your account is confirmed, the employer should correct the schedule.', 'L-36'],
 [/勞保|投保|健保/, '依勞工保險條例第11條及第72條規定，投保單位應於勞工到職當日辦理投保；未依規定辦理致勞工受有損失者，應由投保單位賠償。臺端所述未投保一節，如屬實，得向勞動部勞工保險局檢舉。', 'Under Articles 11 and 72 of the Labor Insurance Act, the employer must enrol workers on their first day and compensate losses from failing to do so. If you were not enrolled, you may report it to the Bureau of Labor Insurance.', 'LI-11 LI-72'],
 [/勞退|退休金|提繳/, '依勞工退休金條例第14條及第31條規定，雇主應按月提繳不低於勞工每月工資百分之六之退休金，未足額提繳致勞工受有損害者，勞工得請求損害賠償。臺端所述提繳情形一節，如屬實，得依規定請求。', 'Under Articles 14 and 31 of the Labor Pension Act, the employer must contribute at least 6% of monthly wages, and workers may claim damages for shortfalls. If your account is confirmed, you may make this claim.', 'LP-14 LP-31'],
 [/懷孕|產假|育嬰|陪產|生理假/, '依性別平等工作法第11條及第21條規定，雇主不得以結婚、懷孕、分娩或育兒為解僱理由，受僱者依法請假時，雇主不得拒絕或為不利處分。臺端所述情形，如屬實，得向地方主管機關提起申訴。', 'Under Articles 11 and 21 of the Gender Equality in Employment Act, an employer may not dismiss someone for marriage, pregnancy, childbirth or childcare, or refuse or punish statutory leave. If your account is confirmed, you may complain to the local authority.', 'GE-11 GE-21'],
 [/性騷/, '依性別平等工作法第13條及第32-1條規定，雇主知悉性騷擾情形時，應採取立即有效之糾正及補救措施；雇主未處理者，受僱者得逕向地方主管機關提起申訴。臺端所述情形，得依上開規定辦理。', 'Under Articles 13 and 32-1 of the Gender Equality in Employment Act, an employer who learns of sexual harassment must act at once, and employees may complain directly to the local authority if it does not. You may proceed under these rules.', 'GE-13 GE-32-1'],
 [/霸凌|辱罵|羞辱|排擠/, '依職業安全衛生法第22-1條至第22-3條規定，雇主應防治職場霸凌，接獲申訴後應進行調查並採取適當措施；被申訴人為最高負責人時，勞工得逕向地方主管機關申訴。臺端所述情形，得依上開規定提出申訴。', 'Under Articles 22-1 to 22-3 of the Occupational Safety and Health Act, employers must prevent workplace bullying and investigate complaints. If the person is the top manager, workers may complain directly to the local authority. You may file a complaint under these rules.', 'OS-22-1 OS-22-2 OS-22-3'],
 [/受傷|職災|職業災害|車禍/, '依勞動基準法第59條規定，勞工因職業災害致傷病時，雇主應補償必需之醫療費用，並於醫療中不能工作時按原領工資數額補償。臺端所述受傷一節，如經認定為職業災害，得依規定請求。', 'Under Article 59 of the Labor Standards Act, the employer must cover necessary medical costs of an occupational injury and pay the original wage while the worker cannot work. If your injury is recognised as occupational, you may claim these.', 'L-59'],
 [/最低工資|基本工資|時薪/, '依最低工資法第5條規定，勞工與雇主雙方議定之工資不得低於最低工資，低於者以最低工資為其工資數額。臺端所述工資數額一節，如屬實，得請求雇主補足差額。', 'Under Article 5 of the Minimum Wage Act, agreed wages may not be below the minimum wage, and the minimum applies if they are. If your account is confirmed, you may claim the difference.', 'MW-5'],
 [/離職證明|服務證明/, '依勞動基準法第19條規定，勞動契約終止時，勞工請求發給服務證明書，雇主或其代理人不得拒絕。臺端得以書面向雇主提出請求。', 'Under Article 19 of the Labor Standards Act, the employer may not refuse a certificate of service when the contract ends. You may request it in writing.', 'L-19']
].map(x => ({re: x[0], zh: x[1], en: x[2], refs: x[3].split(' ').map(r => { const i = r.indexOf('-'); return CODE[r.slice(0, i)] + r.slice(i); })}));

// 更多口語問法：只用來比對，不會顯示在網站上
const MORE = {
 minwage: ['薪水低於最低工資可以嗎|包吃包住薪水比較少可以嗎|工讀一小時給一百五合法嗎|公司給的薪水太低違法嗎','I am paid less than the minimum wage|my hourly pay is too low|is my pay below the legal minimum'],
 paylate: ['公司說沒錢要晚點發薪|這個月薪水沒有進來|老闆說下個月再一起給薪水|薪水拖了好幾天還沒發|公司週轉不靈發不出薪水','the company says it has no money for wages|my pay has not arrived|wages not received this month'],
 deduct: ['弄壞東西被扣錢|主管說要罰錢|客人沒付錢要我賠','they took money out of my pay|made me pay for something I broke'],
 overtime: ['多做了幾個小時沒有錢|下班後繼續工作有錢嗎|公司說加班是自願的所以不給錢|留下來做事沒給錢|加班三小時有多少錢','I stayed late and was not paid|extra hours without pay|working late for free'],
 shift: ['半夜下班早上又要上班|晚班接早班中間睡不夠|下班到上班只隔幾個小時','finish at midnight and start again in the morning|only a few hours between shifts'],
 comp: ['加班只能換休假不能領錢|公司說加班只給補休|加班不給錢只給假','company only gives days off for overtime|forced to take time off instead of overtime money'],
 sunday: ['一個禮拜都沒休息|每天都要上班沒有放假|休假日老闆叫我去上班|整個月沒休假','no days off this week|boss calls me in on my day off|working every day without rest'],
 hours: ['每天工作很久|常常做到半夜|一週工作六十小時|公司工時太長','I work very long hours|sixty hours a week'],
 unusedleave: ['年底剩下的假沒休完|特休歸零合法嗎|剩餘特休不見了|假沒休完公司不給錢','leftover annual leave at year end|lose my unused holidays'],
 annual: ['到職一年有幾天假|新人有特休嗎|我可以放幾天年假','how much holiday do I get in my first year'],
 sick: ['感冒發燒請假會扣錢嗎|請病假全勤沒了|身體不舒服請假|看醫生請假|確診請假','I have a fever and cannot work|lost my bonus because I was sick|doctor visit time off'],
 personal: ['家裡有事要請假|小孩發燒要請假|長輩住院要照顧|帶家人看醫生請假','family emergency time off|my child has a fever'],
 funeral: ['爺爺奶奶走了可以請假嗎|親人去世請假','my grandmother died, can I take leave'],
 severance: ['被資遣可以拿多少錢|資遣的補償金|公司應該賠我幾個月薪水|被裁員可以拿幾個月|做幾年被資遣有多少錢','how much money do I get when I am laid off|compensation after being let go'],
 layoff: ['公司要關門|分店收掉員工怎麼辦|公司賠錢要裁掉我|工廠關廠','they are closing the branch|the shop is shutting down and we lose our jobs|let go because there is no business'],
 notice: ['今天說明天就不用來|突然被資遣沒有提早講','told today that I am laid off tomorrow'],
 resign: ['想換工作要什麼時候講|要提早多久跟主管說不做了|想離開公司要怎麼提|遞辭呈要多久前','when should I tell my boss I am leaving|I want to leave my job|how early to hand in my resignation'],
 fired: ['無緣無故被公司叫走|遲到幾次會被開除|沒去上班會被開除嗎','can they fire me for being late'],
 insure: ['員工很少可以不保勞保嗎|老闆不幫我加保|公司說試用期後才加保','small company says it does not need insurance'],
 injury: ['搬東西閃到腰|在廚房滑倒受傷|工作時手被機器夾到|工作受傷醫藥費誰付|從梯子上掉下來|上班燙傷','slipped and hurt my back at work|cut my hand on a machine|who pays my medical bills after a work accident|fell from a ladder'],
 bully: ['組長在大家面前羞辱我|主管每天針對我|被同事排擠孤立|主管一直找我麻煩|上司用三字經罵我','my supervisor humiliates me in front of others|coworkers isolate me|boss insults me every day'],
 harass: ['主管碰我身體|同事講黃色笑話讓我不舒服|老闆約我單獨吃飯還摸我的手','my supervisor touched me|coworker makes sexual jokes|unwanted touching at work'],
 transfer: ['公司要我去別的縣市上班|被派到很遠的地方上班|臨時要我換到別的分店','sent to work in another city|company wants me to move far away'],
 maternity: ['生完小孩可以休多久|懷孕生產請假','how long can I take off when my baby is born|time off after giving birth'],
 paternity: ['太太生小孩我能放幾天假|太太預產期快到了','my wife is due soon'],
 parental: ['想在家帶小孩一陣子|請假一年帶小孩','stay home with my baby for a year'],
 unemployment: ['沒工作了政府有補助嗎|被裁員後有補助嗎','government money after losing my job'],
 pension6: ['老闆說勞退要自己出|公司沒有存退休金','employer says I must pay my own pension contribution'],
 probation: ['剛到職試用的時候薪水打折','reduced pay for new staff'],
 minservice: ['做不滿兩年要賠錢|簽約金要還嗎','I must pay if I leave before two years'],
 complain: ['想匿名跟政府反應公司違法|公司違法要找誰','who can I call when my company breaks the law'],
 mediate: ['公司不理我要怎麼處理|跟老闆協調不成','my employer ignores my claim'],
 migrant: ['雇主把我的居留證收走|移工可以換老闆嗎','my boss keeps my ARC'],
 contract: ['老闆只有口頭講沒有簽約','only a verbal agreement'],
 typhoon: ['颱風天沒去上班被扣錢|停班還是要上班嗎','storm day and the office is closed'],
 holiday: ['過年要上班錢怎麼算|國慶日上班錢比較多嗎','pay for working on National Day'],
 break: ['沒時間吃飯|中午不能休息','no time to eat lunch at work'],
 discrim: ['面試問我會不會懷孕|因為年紀不用我','asked about pregnancy in an interview|too old for the job']
};
for (const x of QA) if (MORE[x.id]) { x.zq.push(...MORE[x.id][0].split('|')); x.eq.push(...MORE[x.id][1].split('|')); }