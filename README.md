# StandoffCase

### LINKS

/auth/vk - Авторизация через ВК

/auth/twitch - Авторизация через Twitch

/auth/youtube - Авторизация через Google

/auth/logout - Выход с сайта




### API CASE

GET /api/case/list - Список кейсов и тем

GET /api/case/get/{id} - Информация о кейсе

POST /api/case/open/{id}/{multiplier} - Открыть кейс




### API CONTRACT

POST /api/contract/create - Cделать контракт (ids - array)







### API UPGRADE

GET /api/upgrade/items - Список вещей для Upgrade (name, maxPrice, minPrice)

POST /api/upgrade/start - Сделать апгред
Данные при использовании баланса (amount = баланс который хочется апгрейднуть, selectItem = ID предмета который выбран для получения в апгрейде)
Данные при использовании предметов (ids = array, selectItem = ID предмета который выбран для получения в апгрейде)






### API ITEM

POST /api/item/sell - Продажа предметов (ids - array, type - all(Продажа всех предметов, ids отправлять не нужно) or ids(Продажа предметов по id, ids отправлять нужно))





### API USER

GET /api/user/info - Получить инфорамацию пользователя

GET /api/user/{userId}/inventory/{type}?minPrice=&maxPrice&name=&rarity - Получить инвентарь пользователя (type = active или history, userId = ID пользователя)

GET /api/user/{userId}/stats - Получение статистики пользователя

GET /api/user/{userId}/contracts - Получение контрактов пользователя

GET /api/user/{userId}/upgrades - Получение upgrdes пользователя






### API TICKET

GET /api/ticket/list - Список тикетов

POST /api/ticket/create - Создать тикет (title = заголовок, msg = сообщение) 

POST /api/ticket/send - Отправить сообщение в тикет (msg = сообщение, id = ID тикета) 





### API TOP

GET /api/top/day - Топ дня

GET /api/top/all - Топ за всё время


## API REF

GET /invite/{id} - Реферальная ссылка (ID - ID игрока) Нужно делать тебе редирект с https://standoff-case.ru/invite/{id} на https://api.standoff-case.ru/invite/{id}

GET /api/ref/info - Информация при заходе в рефералку

POST /api/ref/update - Обновить реферальный код (code - новый код)

POST /api/ref/active - Активировать реферальный код (code - код для активации)




## API BATTLE

GET /api/battle/list - Список кейсов с баттлами

POST /api/battle/create - создать баттл (case_id - ID кейса)

POST /api/battle/cancel - отменить баттл (id - ID кейса)

POST /api/battle/join - Присоединиться к баттлу (case_id - ID кейса)

GET /api/battle/get/{id} - информация о батле {id} - Id батла





### Данные Users

id - ID Пользователя 

firstname	- Имя пользователя

lastname - Фамилия пользователя

photo	- Изображение пользователя

balance - Баланс пользователя

bonus_balance - Бонусный баланс пользователя

level - Права пользователя 

dist_id	- ID в социальной сети

account_type - Регистрация через 0 - ВК; 1 - Twitch; 4 - google

remember_token - токен пользователя

created_at - дата создания пользователя

updated_at - дата редактирования пользователя








### Данные Items

id - ID предмета 

class_name - качество предмета

image - изображение предмета

name - название оружия

subname - название предмета

price - стоимость предмета

contract_block - блокировка предмета в контрактах

created_at - дата создания предмета

updated_at - дата редактирования предмета








### Данные CASES

id - ID кейса 

invisible_case - скрытие кейсы

case_index - порядочный номер кейса

case_theme_id	- серия кейса для группировки

name - название кейса

discount - скидка

price	- стоимость без скидки

is_boost - ???

case_opened	- кол-во открытий

case_get - ???

case_youtubers_opened	- кол-во открытий ютубером

arcane - регулировка шанса на выпадение arcane

common - регулировка шанса на выпадение common

epic - регулировка шанса на выпадение epic

legendary - регулировка шанса на выпадение legendary

rare - регулировка шанса на выпадение rare

uncommon - регулировка шанса на выпадение uncommon

unique_boost - ???

max_count	double - ???

max_price	double - ???

unique_chance - ???

unique_sum - ???

is_free	- бесплатный или платный кейс

points - ???

bonus - ???

bonus_desc - ???

created_at - дата создания кейса

updated_at - дата редактирования кейса







### Данные СaseТhemes

id

invisible	- Отображение

theme	- Название

color	- цвет

index	- порядковый номер для отображения

created_at

updated_at





### Данные CaseItem

id - ID 

cases_id - ID кейса

item_id - ID предмета

chance - шанс выпадения

is_boost - ???

created_at - дата добаления предмета в кейс

updated_at - дата редактирования предмета в кейсе









