# Backend Zen-Money

Запуск: `npm install`, затем `node server.js`. Сервер слушает порт 3001. При первом запуске создаёт `database.sqlite`, таблицы `categories` и `transactions` и три начальные категории. SQLite фильтрует операции по `category_id`, `type`, `from`, `to`.

MVC: модели выполняют SQL-запросы, контроллеры проверяют входные данные и отправляют HTTP-ответы, маршруты связывают URL с контроллерами. Ответы ошибок имеют вид `{ "error": "..." }`.

## Проверка API

Проверено локально через `curl` 08.12.2026. Примеры запросов и полученных ответов:

```text
GET /categories                       200 [{"id":1,"name":"Зарплата","type":"income"},{"id":2,"name":"Продукты","type":"expense"},{"id":3,"name":"Транспорт","type":"expense"}]
POST /categories {"name":"Подарки","type":"income"}
                                      201 {"id":4,"name":"Подарки","type":"income"}
GET /transactions                     200 []
POST /transactions {"amount":120.5,"category_id":1,"date":"2026-12-08","comment":"Тест"}
                                      201 {"id":1,"amount":120.5,"category_id":1,"date":"2026-12-08","comment":"Тест"}
GET /transactions?type=income&category_id=1&from=2026-12-01&to=2026-12-31
                                      200 [{"id":1,"amount":120.5,"category_id":1,"date":"2026-12-08","comment":"Тест","category_name":"Зарплата","type":"income"}]
PUT /transactions/1 {"amount":130,"category_id":2,"date":"2026-12-07","comment":"Исправлено"}
                                      200 {"id":1,"amount":130,"category_id":2,"date":"2026-12-07","comment":"Исправлено"}
DELETE /transactions/1                200 {"message":"Операция удалена"}
POST /transactions {"amount":-2,"category_id":1,"date":"2026-12-08"}
                                      400 {"error":"Сумма должна быть числом больше нуля"}
DELETE /transactions/1                404 {"error":"Операция не найдена"}
```
