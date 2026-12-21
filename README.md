# Diappy

מנוי טיטולים שיודע מתי נגמר. הריפו מכיל את האפליקציה, האריזה, הספקים והמשימות.

## להתחיל

צריך Node 22.18 ומעלה ואת האפליקציה Expo Go בטלפון. לא צריך Xcode.

```bash
npm run setup     # פעם אחת: מתקין, מעצב קוד ובודק
npm start         # וסורקים את הקוד עם מצלמת הטלפון
```

Expo Go פותחת רק גרסת SDK אחת. אם היא כותבת שהפרויקט חדש מדי, מוחקים את `node_modules` ומריצים `EXPO_SDK=57 npm run setup`. אם הטלפון והמחשב לא ברשת אחת, `npm start -- --tunnel`.

`setup` כותב את הגרסאות ל־`package.json`. עושים commit לו ול־`package-lock.json`, ומשם מספיק `npm install`.

ביומיום:

```bash
npm start         # האפליקציה בטלפון
npm run ios       # בנייה מלאה, צריך Xcode
npm run check     # טיפוסים, lint, בדיקות ומשימות
npm run tasks     # מה אפשר להתחיל עכשיו
npm run economics # כמה נשאר מכל קופסה
```

## Claude Code

מריצים `claude` בתיקייה. שני תוספים מופעלים ב־`.claude/settings.json`. אם הם לא הותקנו לבד:

```bash
claude plugin install mattpocock-skills@claude-plugins-official
claude plugin install expo@claude-plugins-official
curl -fsSL https://heroui.com/install | bash -s heroui-native
```

השורה השלישית מוסיפה את ה־skill הרשמי של HeroUI Native. ההגדרה של Matt Pocock כבר מוכנה ב־`docs/agents`, אין צורך להריץ `/setup-matt-pocock-skills`.

| מתי | מה מריצים |
|---|---|
| מה עושים עכשיו | `/next-task` |
| רעיון שעוד לא סגור | `/grill-with-docs` |
| מרעיון סגור למשימות | `/to-spec`, ואז `/to-tickets` |
| לבנות | `/implement`, ולוגיקה עם `/tdd` |
| לפני מיזוג | `/code-review` |
| באג עקשן | `/diagnosing-bugs` |
| פעם בכמה שבועות | `/improve-codebase-architecture` |
| ספקים וכלכלה | `/supplier-outreach`, `/box-economics` |

## לשנות את המראה

הכול ב־`src/global.css`. לדוגמה, `--color-highlight` משנה את הלילך בכל האפליקציה, ו־`--accent` את הכפתורים הראשיים.

## מה איפה

| תיקייה | מה בה |
|---|---|
| `src/core` | תחזית, משלוחים, מידות וכלכלה, עם בדיקות |
| `src/app` | המסכים |
| `src/ui`, `src/components` | רכיבים |
| `tasks` | המשימות, קובץ לכל אחת |
| `docs` | מוצר, מותג, שלבים, החלטות, סיכונים ומחקר |
| `ops` | ספקים ונוסחי פנייה |
| `packaging` | מפרט, 14 גיליונות ופריסות |
| `design/logo` | הדמות והלוגו |

האפליקציה שומרת מידע רק בטלפון. אין עדיין שרת, חשבונות או תשלום. המזהה `com.diappy.app` ב־`app.json` זמני, וצריך לקבוע אותו לפני ההעלאה הראשונה לחנות.
