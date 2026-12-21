# Context

The words this project uses. Code uses the English term, the app uses the Hebrew one.

| Term | In the app | Meaning |
|---|---|---|
| Household | המשפחה | One subscription: a child, their stock, and the next box. The unit everything hangs on |
| Child | | Nickname, birth month, weight. Never a full name or birth date |
| Stock | המלאי | A count of diapers at home and the day it was true. Between reports it is an estimate |
| Report | לעדכן כמה נשאר | A parent's rough answer about the stock. Replaces the count and nudges the rate |
| Rate (`perDay`) | קצב | Diapers used per day. Starts from the size, then learns from reports |
| Forecast | תחזית | The stock on each of the next 14 days, box included |
| Late | זה ייגמר לפני | Stock ends before the box arrives |
| Rush | להקדים | Moving the next box to the first possible delivery day |
| Box | הקופסה | The next delivery: packs, wipes, two samples, a date |
| Pack | חבילה | 40 diapers. An assumption until task 13 |
| Cadence | כל כמה זמן | 2 or 4 weeks between boxes |
| Lock | ננעלת | Two days before delivery at 20:00. After it, the box cannot change |
| Skip | לדלג | This box is not sent or charged. The next one is |
| Pause | הקפאה | No boxes until the parent turns it off |
| Cancel | ביטול | Ends the subscription and deletes the household |

Avoid: "order" (we send boxes, parents do not order), "user" (say household or parent), "inventory" (say stock; inventory is the warehouse).
