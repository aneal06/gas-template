/**
 * ※※※事前準備※※※
 * 自身のGoogleカレンダーから「日本の祝日」を登録解除する。
 * また、下記を「カレンダーを追加」から追加する。
 * カレンダーID：ja.japanese.official#holiday@group.v.calendar.google.com
 *
 * 既存の「日本の祝日」カレンダーのIDは下記で、上記と重複登録できない。
 * カレンダーID：ja.japanese#holiday@group.v.calendar.google.com
 * https://zenn.dev/gas/articles/f052a8ecb242e4
 */
function getDateNameOnSpredSheet(startTime, endTime) {
/**
 * Googleカレンダーの「日本の祝日」カレンダーから
 * 指定範囲の祝日を取得し、現在アクティブなシートに書き出します。
 */
  // 1. スプレッドシートとシートの取得
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getActiveSheet();
  // 5. データを書き出す準備
  sheet.clear(); // シートをクリア
  sheet.getRange(1, 1, 1, 2).setValues([['日付', '祝日名']]); // ヘッダーを設定
  sheet.getRange(1, 1, 1, 2).setFontWeight('bold'); // ヘッダーを太字に

  const eventData = getDateNameList(startTime, endTime);
  // 7. データがある場合のみシートに一括書き込み
  if (eventData.length > 0) {
    const dataRange = sheet.getRange(2, 1, eventData.length, 2);
    dataRange.setValues(eventData);

    // 日付列のフォーマットを 'yyyy/MM/dd' に設定 (時刻は不要なため)
    sheet.getRange(2, 1, eventData.length, 1).setNumberFormat('yyyy/MM/dd');

    // 列幅を自動調整
    sheet.autoResizeColumn(1);
    sheet.autoResizeColumn(2);

    Logger.log(`${eventData.length} 件の祝日を書き出しました。`);
  } else {
    sheet.getRange(2, 1).setValue('期間内に祝日はありませんでした。');
    Logger.log('期間内に祝日はありませんでした。');
  }
}

function getDateNameList(startTime, endTime) {
  const events = getEventList(startTime, endTime);
  // 6. 祝日データを配列に格納
  const eventData = [];
  for (const event of events) {
    const title = event.getTitle();

    // 祝日は終日予定(AllDayEvent)ですが、getStartTime()で
    // その日付の0時0分が取得されます。
    const eventTime = event.getStartTime();

    eventData.push([title, eventTime]);
  }
  console.log(`${eventData}`);
  return eventData;
}

function getEventList(startTime, endTime) {
  /**
 * Googleカレンダーの「日本の祝日」カレンダーから
 * 今年1年間の祝日を取得します。
 */
  // 2. カレンダーの取得 (日本の祝日カレンダー)
  const calendarId = 'ja.japanese.official#holiday@group.v.calendar.google.com';
  const calendar = CalendarApp.getCalendarById(calendarId);

  if (!calendar) {
    Logger.log('カレンダーが見つかりませんでした。ID: ' + calendarId);
    return;
  }

  // 3. 取得期間の設定 (今 から 1年後 まで)
  if (startTime == null || startTime == undefined) {
    startTime = new Date();
  }
  if (endTime == null || endTime == undefined) {
    const nextYear = new Date().getFullYear() + 1;
    endTime = new Date(); // 今日付をコピー
    endTime.setFullYear(nextYear);
  }
  console.log(`${startTime} 〜 ${endTime}`);//正しい

  // 4. カレンダーから祝日を取得
  const events = calendar.getEvents(startTime, endTime);
  return events;
}

