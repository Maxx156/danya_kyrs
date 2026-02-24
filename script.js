// ---------- ДАННЫЕ (51 слово) ----------
const wordsDB = [
    { id: 'kringe', word: 'Кринж', stress: 'кри́нж', short: 'Чувство неловкости, стыда за кого-то.', meaning: 'Чувство неловкости, стыда или смущения за действия другого человека.', etymology: 'От англ. cringe — съёживаться, сжиматься. В интернете приобрело значение «испанский стыд».', examples: ['Он так неудачно пошутил — полный кринж!', 'Смотреть это видео — сплошной кринж.'], synonyms: ['Испанский стыд', 'Неловкость', 'Зашквар'], related: ['Кринжовый', 'Кринжевать'], popularity: 95, date: '2023-05-12' },
    { id: 'sigma', word: 'Сигма', stress: 'си́гма', short: 'Независимый мужчина, «одинокий волк».', meaning: 'Мужчина, который не нуждается в одобрении социума, живёт сам по себе, противопоставляется «альфам» и «бетам».', etymology: 'Из интернет-мемов про типы личности; сигма — редкий тип, стоящий вне иерархии.', examples: ['Он не ходит в клубы, всё время работает над собой — настоящая сигма.', 'Сигма не гонится за толпой, толпа гонится за ним.'], synonyms: ['Одиночка', 'Интроверт', 'Филосов'], related: ['Альфа', 'Бета', 'Тета'], popularity: 88, date: '2023-08-20' },
    { id: 'zhiza', word: 'Жиза', stress: 'жи́за', short: 'Жизненно, ситуация из жизни.', meaning: 'Слово выражает согласие с тем, что описанная ситуация типична, знакома.', etymology: 'Сокращение от «жизненно». Популярно в комментариях и мемах.', examples: ['— Вечно так: только собрался поесть, как зовут на работу. — Жиза!', 'Мем про то, как кот удивляется — чистая жиза.'], synonyms: ['Жизненно', 'Реально', 'В точку'], related: ['Жизовый'], popularity: 76, date: '2024-01-05' },
    { id: 'rofl', word: 'Рофл', stress: 'ро́фл', short: 'Шутка, прикол, ирония.', meaning: 'Смешная ситуация, розыгрыш, шутка (часто с оттенком «не принимай всерьёз»).', etymology: 'Англ. ROFL — Rolling On the Floor Laughing (катаюсь по полу от смеха).', examples: ['Да это просто рофл, не обижайся.', 'Он кинул рофл в чат, и все поржали.'], synonyms: ['Прикол', 'Смех', 'Ирония'], related: ['Рофлить', 'Зарофлить'], popularity: 82, date: '2023-10-30' },
    { id: 'crush', word: 'Краш', stress: 'кра́ш', short: 'Человек, в которого тайно влюблён.', meaning: 'Объект обожания, часто безответного; тот, кто нравится.', etymology: 'От англ. crush — разбивать, сокрушать (переносно — влюблённость).', examples: ['Мой краш сегодня проходил мимо, а я даже не поздоровалась.', 'Она — мой школьный краш.'], synonyms: ['Возлюбленный', 'Предмет воздыхания'], related: ['Крашиха', 'Крашевый'], popularity: 90, date: '2023-06-18' },
    { id: 'vibe', word: 'Вайб', stress: 'ва́йб', short: 'Атмосфера, настроение.', meaning: 'Эмоциональная атмосфера, ощущение от места, события или человека.', etymology: 'От англ. vibe — вибрация, колебание. В сленге — настроение, энергетика.', examples: ['У этого кафе хороший вайб.', 'Сегодня вайб не очень, пойду домой.'], synonyms: ['Атмосфера', 'Энергетика', 'Настроение'], related: ['Вайбовый'], popularity: 87, date: '2023-09-14' },
    { id: 'lol', word: 'Лол', stress: 'лол', short: 'Громко смеяться, обозначение шутки.', meaning: 'Выражение смеха, часто ироничное. Используется как междометие.', etymology: 'Англ. LOL — Laughing Out Loud (громко смеюсь вслух).', examples: ['Ты это серьезно? Лол!', 'Лол, какой прикол.'], synonyms: ['Смешно', 'Ржу'], related: ['Лолка', 'Лолный'], popularity: 94, date: '2023-04-01' },
    { id: 'flex', word: 'Флексить', stress: 'фле́ксить', short: 'Хвастаться, выставлять напоказ.', meaning: 'Демонстрировать свои достижения, богатство, крутость, часто вызывающе.', etymology: 'От англ. flex — сгибать (мышцы), показывать силу. В хип-хоп культуре — хвастаться.', examples: ['Он пришёл в новой тачке, флексит перед всеми.', 'Хватит флексить, никто не впечатлён.'], synonyms: ['Хвастаться', 'Понтоваться', 'Выпендриваться'], related: ['Флекс', 'Зафлексить'], popularity: 79, date: '2023-11-20' },
    { id: 'hype', word: 'Хайп', stress: 'хайп', short: 'Шумиха, ажиотаж.', meaning: 'Искусственно созданный ажиотаж вокруг чего-либо, часто временный.', etymology: 'От англ. hype — шумиха, навязчивая реклама.', examples: ['Этот трек создал огромный хайп.', 'Хайп вокруг нового телефона уже спал.'], synonyms: ['Шумиха', 'Ажиотаж', 'Пиар'], related: ['Хайпить', 'Хайповый'], popularity: 86, date: '2023-07-22' },
    { id: 'check', word: 'Чекать', stress: 'че́кать', short: 'Проверять, смотреть.', meaning: 'Проверять информацию, просматривать профиль в соцсетях, оценивать.', etymology: 'От англ. check — проверять.', examples: ['Чекни мою новую фотку.', 'Надо чекать почту.'], synonyms: ['Проверять', 'Смотреть', 'Глянуть'], related: ['Зачекать', 'Чек'], popularity: 81, date: '2023-12-01' },
    { id: 'ship', word: 'Шипперить', stress: 'ши́пперить', short: 'Представлять романтические отношения между персонажами или людьми.', meaning: 'Фантазировать о романтической связи между двумя людьми (реальными или вымышленными).', etymology: 'От англ. relationship — отношения. Сокращение ship + суффикс.', examples: ['Я шипперю этих двоих из сериала.', 'Они такие милые вместе, сразу их зашипперила.'], synonyms: ['Сводить', 'Пейрить'], related: ['Шип', 'Шиппер'], popularity: 72, date: '2024-02-10' },
    { id: 'use', word: 'Юзать', stress: 'ю́зать', short: 'Использовать.', meaning: 'Применять что-либо, пользоваться.', etymology: 'От англ. use — использовать.', examples: ['Я юзаю этот шампунь уже год.', 'Какую прогу ты юзаешь для монтажа?'], synonyms: ['Использовать', 'Пользоваться', 'Применять'], related: ['Заюзать', 'Юзер'], popularity: 77, date: '2023-08-30' },
    { id: 'agry', word: 'Агриться', stress: 'а́гриться', short: 'Злиться, раздражаться.', meaning: 'Проявлять агрессию, злиться на кого-то или что-то в интернете или жизни.', etymology: 'От англ. agry — злой (сокр. от angry).', examples: ['Не агрись, это просто шутка.', 'Он агрится на всех в комментариях.'], synonyms: ['Злиться', 'Беситься', 'Раздражаться'], related: ['Агр', 'Заагрить'], popularity: 70, date: '2024-01-18' },
    { id: 'bait', word: 'Байтить', stress: 'ба́йтить', short: 'Провоцировать, вводить в заблуждение.', meaning: 'Пытаться спровоцировать собеседника на эмоциональную реакцию, обмануть.', etymology: 'От англ. bait — приманка, наживка.', examples: ['Не ведись, он тебя байтит.', 'Этот заголовок просто байт.'], synonyms: ['Провоцировать', 'Троллить'], related: ['Байт', 'Забайтить'], popularity: 68, date: '2023-11-05' },
    { id: 'go', word: 'Го', stress: 'го', short: 'Призыв к действию: пойдём, давай.', meaning: 'Приглашение сделать что-то вместе (пойти куда-то, начать игру и т.д.).', etymology: 'От англ. go — идти.', examples: ['Го в кино?', 'Го играть!'], synonyms: ['Погнали', 'Давай', 'Вперед'], related: ['Гоу'], popularity: 83, date: '2023-06-25' },
    { id: 'deadinside', word: 'Дед инсайд', stress: 'дэд инса́йд', short: 'Мрачный, апатичный человек.', meaning: 'Человек, который чувствует себя опустошённым, потерявшим интерес к жизни (часто иронично).', etymology: 'От англ. dead inside — мёртвый внутри. Популяризировано аниме и субкультурами.', examples: ['После этой новости я дед инсайд.', 'Типичный дед инсайд — сидит в чёрной одежде и слушает грустную музыку.'], synonyms: ['Апатичный', 'Опустошённый'], related: ['Депрессия', 'Грусть'], popularity: 74, date: '2023-12-12' },
    { id: 'zashkvar', word: 'Зашквар', stress: 'зашква́р', short: 'Позор, что-то неприемлемое.', meaning: 'Постыдная ситуация, действие, которое осуждается обществом.', etymology: 'Из тюремного жаргона (зашквариться — испортиться, стать грязным).', examples: ['Носить такую одежду — зашквар.', 'Это полный зашквар!'], synonyms: ['Позор', 'Срам', 'Кринж'], related: ['Зашкварный'], popularity: 85, date: '2023-09-01' },
    { id: 'imba', word: 'Имба', stress: 'имба́', short: 'Нечто очень крутое, дисбалансное.', meaning: 'Что-то очень сильное, крутое, лучшее (часто в играх — оружие, персонаж).', etymology: 'От англ. imbalance — дисбаланс. В играх — что-то слишком мощное.', examples: ['Этот скин — просто имба!', 'Новый перк — имба.'], synonyms: ['Топ', 'Круто', 'Мощь'], related: ['Имбовый'], popularity: 91, date: '2023-07-07' },
    { id: 'easy', word: 'Изи', stress: 'и́зи', short: 'Легко, без усилий.', meaning: 'Что-то простое, не требующее усилий.', etymology: 'От англ. easy — легко.', examples: ['Сделать это? Изи!', 'Экзамен был изи.'], synonyms: ['Легко', 'Просто', 'Не вопрос'], related: ['Изи катка'], popularity: 78, date: '2023-10-10' },
    { id: 'dumer', word: 'Думер', stress: 'ду́мер', short: 'Пессимистичный молодой человек, разочарованный в жизни.', meaning: 'Тип личности, противоположный хипстеру; думер — молодой человек, который разочарован, много грустит, часто связан с определённой эстетикой.', etymology: 'От англ. doom — рок, гибель. Возник в интернет-культуре.', examples: ['Он типичный думер — сидит в качалке и слушает депрессивную музыку.', 'Думеры грустят о будущем.'], synonyms: ['Пессимист', 'Грустный'], related: ['Думскроллинг'], popularity: 65, date: '2024-03-01' },
    { id: 'proof', word: 'Пруф', stress: 'пруф', short: 'Доказательство, ссылка на источник.', meaning: 'Просьба предоставить доказательства, ссылку, подтверждение информации.', etymology: 'От англ. proof — доказательство.', examples: ['Кидай пруфы, иначе не верю.', 'Где пруф, что это правда?'], synonyms: ['Доказательство', 'Ссылка', 'Источник'], related: ['Пруфлинк'], popularity: 80, date: '2023-08-08' },
    { id: 'toxic', word: 'Токсик', stress: 'то́ксик', short: 'Токсичный человек, который портит другим настроение.', meaning: 'Человек, который постоянно негативно влияет на окружающих, язвит, критикует, создаёт конфликты.', etymology: 'От англ. toxic — ядовитый. В интернете — человек, отравляющий общение.', examples: ['Не общайся с ним, он настоящий токсик.', 'В чат зашёл токсик и начал всех оскорблять.'], synonyms: ['Язва', 'Агрессор', 'Хам'], related: ['Токсичный', 'Токсичность'], popularity: 84, date: '2023-12-20' },
    { id: 'donate', word: 'Задонатить', stress: 'задона́тить', short: 'Пожертвовать деньги (обычно стримеру, в игру).', meaning: 'Перевести денежное пожертвование, часто во время стрима или в игре для поддержки.', etymology: 'От англ. donate — жертвовать.', examples: ['Я задонатил стримеру 500 рублей.', 'Он задонатил на развитие сервера.'], synonyms: ['Пожертвовать', 'Перевести', 'Поддержать рублём'], related: ['Донат', 'Донатер'], popularity: 72, date: '2023-11-15' },
    { id: 'kringe2', word: 'Кринжовый', stress: 'кринжо́вый', short: 'Вызывающий чувство неловкости, стыдный.', meaning: 'Прилагательное от «кринж» — то, что вызывает испанский стыд.', etymology: 'От англ. cringe + русский суффикс.', examples: ['Это был очень кринжовый разговор.', 'Кринжовое видео завирусилось.'], synonyms: ['Стыдный', 'Неловкий', 'Зашкварный'], related: ['Кринж', 'Кринжевать'], popularity: 77, date: '2023-09-05' },
    { id: 'hate', word: 'Хейтить', stress: 'хе́йтить', short: 'Ненавидеть, агрессивно критиковать.', meaning: 'Проявлять неприязнь, оскорблять, критиковать кого-то или что-то в интернете.', etymology: 'От англ. hate — ненавидеть.', examples: ['Почему ты хейтишь мой новый трек?', 'В комментариях начали хейтить блогера.'], synonyms: ['Троллить', 'Оскорблять', 'Гнобить'], related: ['Хейт', 'Хейтер'], popularity: 79, date: '2024-01-10' },
    { id: 'topchik', word: 'Топчик', stress: 'то́пчик', short: 'Что-то отличное, лучший.', meaning: 'Высшая оценка чему-либо: круто, здорово, классно.', etymology: 'От англ. top — верх, лучший. Уменьшительно-ласкательная форма.', examples: ['Новый фильм — просто топчик!', 'Ты сегодня выглядишь топчик.'], synonyms: ['Класс', 'Супер', 'Отлично'], related: ['Топ', 'Топовый'], popularity: 81, date: '2024-02-01' },
    { id: 'bullying', word: 'Буллинг', stress: 'бу́ллинг', short: 'Травля, агрессивное преследование.', meaning: 'Систематическое агрессивное поведение, издевательства над человеком, часто в школе или коллективе.', etymology: 'От англ. bullying — издевательство, травля.', examples: ['В школе процветает буллинг.', 'Он стал жертвой буллинга из-за своей внешности.'], synonyms: ['Травля', 'Издевательства'], related: ['Буллер', 'Антибуллинг'], popularity: 68, date: '2023-10-12' },
    { id: 'chill', word: 'Чиллить', stress: 'чи́ллить', short: 'Расслабляться, отдыхать.', meaning: 'Проводить время в расслабленном состоянии, ничего не делать.', etymology: 'От англ. chill — прохлада, расслабление.', examples: ['Сегодня буду чиллить дома.', 'После работы идём чиллить в парк.'], synonyms: ['Отдыхать', 'Релаксировать', 'Тусить (в спокойном смысле)'], related: ['Чилл', 'Зачиллить'], popularity: 86, date: '2023-08-28' },
    { id: 'hypezhor', word: 'Хайпожор', stress: 'хайпожо́р', short: 'Человек, который ловит хайп на всём подряд.', meaning: 'Тот, кто пытается использовать любую возможность для привлечения внимания, часто безвкусно.', etymology: 'От «хайп» + «жор» (пожиратель).', examples: ['Этот блогер — настоящий хайпожор, снимает всё подряд.', 'Хайпожоры заполонили TikTok.'], synonyms: ['Хайпожорка', 'Пиарщик'], related: ['Хайп', 'Хайпить'], popularity: 63, date: '2024-02-20' },
    { id: 'bombit', word: 'Бомбит', stress: 'бомби́т', short: 'Сильно раздражает, бесит.', meaning: 'Выражение сильного раздражения, гнева. Обычно: «меня бомбит».', etymology: 'От глагола «бомбить» — вызывать взрыв эмоций.', examples: ['Меня бомбит от этой несправедливости.', 'Его поведение просто бомбит!'], synonyms: ['Бесит', 'Злит', 'Раздражает'], related: ['Бомбический (в другом значении)'], popularity: 75, date: '2023-07-30' },
    { id: 'swipe', word: 'Свайп', stress: 'свайп', short: 'Проведение пальцем по экрану.', meaning: 'Жест на сенсорном экране: пролистывание, смахивание.', etymology: 'От англ. swipe — проводить пальцем.', examples: ['Свайпни вправо, если понравилось.', 'В Tinder всё решает свайп.'], synonyms: ['Пролистывание', 'Смахивание'], related: ['Свайпать', 'Свайпнуть'], popularity: 70, date: '2023-09-18' },
    { id: 'facepalm', word: 'Фейспалм', stress: 'фейспа́лм', short: 'Жест разочарования: рука на лице.', meaning: 'Выражение разочарования, глупости, неловкости — закрыть лицо рукой.', etymology: 'От англ. facepalm — лицо + ладонь. Мемный жест.', examples: ['Когда услышал его аргументы, сделал фейспалм.', 'Фейспалм, какой же он тупой.'], synonyms: ['Рукалицо'], related: ['Лицо', 'Ладонь'], popularity: 64, date: '2023-12-05' },
    { id: 'like', word: 'Лайкать', stress: 'ла́йкать', short: 'Ставить отметку «нравится».', meaning: 'Оценивать положительно контент в соцсетях, нажимая сердечко или палец вверх.', etymology: 'От англ. like — нравится.', examples: ['Лайкай мои фотки!', 'Он лайкает всё подряд.'], synonyms: ['Одобрять', 'Отмечать'], related: ['Лайк', 'Лайкнуть'], popularity: 82, date: '2023-05-30' },
    { id: 'repost', word: 'Репост', stress: 'репо́ст', short: 'Поделиться публикацией.', meaning: 'Повторная публикация чужой записи у себя на странице.', etymology: 'От англ. repost — перепубликовать.', examples: ['Сделай репост, чтобы поддержать акцию.', 'За репост не гарантирую ничего.'], synonyms: ['Перепост', 'Шеринг'], related: ['Репостить', 'Зарепостить'], popularity: 73, date: '2023-06-08' },
    { id: 'follow', word: 'Фолловить', stress: 'фо́лловить', short: 'Подписываться на обновления.', meaning: 'Подписываться на человека или блог в соцсетях, чтобы следить за контентом.', etymology: 'От англ. follow — следовать.', examples: ['Фолловь меня в Instagram!', 'Я фолловлю этого блогера давно.'], synonyms: ['Подписываться'], related: ['Фолловер', 'Фолловинг'], popularity: 71, date: '2023-07-15' },
    { id: 'troll', word: 'Троллить', stress: 'тро́ллить', short: 'Подшучивать, провоцировать.', meaning: 'Размещать провокационные сообщения в интернете, чтобы вызвать эмоции или смех.', etymology: 'От англ. troll — ловить на удочку, в интернет-сленге — провокатор.', examples: ['Хватит троллить новичков.', 'Он просто троллит, не обращай внимания.'], synonyms: ['Провоцировать', 'Подкалывать'], related: ['Тролль', 'Троллинг'], popularity: 78, date: '2023-10-01' },
    { id: 'guide', word: 'Гайд', stress: 'гайд', short: 'Руководство, инструкция.', meaning: 'Подробное описание, как что-то сделать, особенно в играх или программах.', etymology: 'От англ. guide — руководство.', examples: ['Посмотри гайд по прохождению уровня.', 'Она написала гайд по макияжу.'], synonyms: ['Инструкция', 'Туториал'], related: ['Гайдить', 'Нагайдить'], popularity: 74, date: '2023-11-22' },
    { id: 'pal', word: 'Паль', stress: 'паль', short: 'Подделка, фейк.', meaning: 'Поддельная вещь (часто одежда, обувь известных брендов), контрафакт.', etymology: 'От англ. pal — друг? Скорее от «паленый» — поддельный.', examples: ['Купил кроссовки, а это паль.', 'На рынке продают паль.'], synonyms: ['Подделка', 'Фейк', 'Контрафакт'], related: ['Пальё', 'Паленый'], popularity: 62, date: '2024-01-25' },
    { id: 'sasny', word: 'Сасный', stress: 'са́сный', short: 'Сексуально привлекательный.', meaning: 'Прилагательное, описывающее человека, который вызывает сексуальное влечение (часто в молодёжной среде).', etymology: 'От англ. sassy — дерзкий, но в русском приобрело другое значение. Возможно, от «sauce» — крутой.', examples: ['Она сегодня такая сасная!', 'Этот актёр сасный.'], synonyms: ['Сексуальный', 'Привлекательный', 'Горячий'], related: ['Сасность'], popularity: 69, date: '2024-02-14' },
    { id: 'tubik', word: 'Тюбик', stress: 'тю́бик', short: 'Молодой неопытный парень.', meaning: 'Уничижительное название молодого человека, который не разбирается в жизни, глуповат.', etymology: 'От слова «тюбик» как что-то маленькое и сжимаемое. В сленге — сопляк.', examples: ['Этот тюбик даже не знает, как кнопку нажать.', 'Собрались тюбики во дворе.'], synonyms: ['Сопляк', 'Молокосос', 'Лох'], related: ['Тюбик (в прямом смысле)'], popularity: 55, date: '2024-03-05' },
    { id: 'skuf', word: 'Скуф', stress: 'скуф', short: 'Мужчина средних лет с пивным животом.', meaning: 'Уничижительное обозначение мужчины 30-40 лет, который перестал следить за собой, обрюзг.', etymology: 'Из интернет-мемов, возможно сокращение от «скуф» — старый, унылый.', examples: ['Посмотри на этого скуфа в автобусе.', 'Скуфы сидят в качалках и думают, что они альфы.'], synonyms: ['Офисный планктон', 'Старпер'], related: ['Скуфство'], popularity: 60, date: '2023-12-28' },
    { id: 'altushka', word: 'Альтушка', stress: 'альту́шка', short: 'Девушка альтернативной внешности.', meaning: 'Девушка, которая придерживается альтернативной моды (темная одежда, пирсинг, необычный макияж).', etymology: 'От англ. alternative — альтернативный.', examples: ['Альтушки часто тусуются у этого бара.', 'Она оделась как типичная альтушка.'], synonyms: ['Альтернативщица', 'Неформалка'], related: ['Альт', 'Альтернатива'], popularity: 66, date: '2024-01-30' },
    { id: 'normis', word: 'Нормис', stress: 'но́рмис', short: 'Обычный, среднестатистический человек.', meaning: 'Человек без ярко выраженных увлечений, субкультуры, «нормальный».', etymology: 'От англ. normal — нормальный.', examples: ['Нормисы не поймут наш юмор.', 'Он типичный нормис: работает, спит, ест.'], synonyms: ['Обыватель', 'Мейнстримщик'], related: ['Нормальность'], popularity: 58, date: '2023-11-10' },
    { id: 'programmist', word: 'Погромист', stress: 'погроми́ст', short: 'Ироничное название программиста.', meaning: 'Шутливое искажение слова «программист», часто используется с самоиронией.', etymology: 'Интернет-мем, игра слов.', examples: ['Я погромист, пишу на пайтоне.', 'Погромисты — новая элита.'], synonyms: ['Кодер', 'Айтишник'], related: ['Прога', 'Код'], popularity: 67, date: '2023-09-25' },
    { id: 'dnokly', word: 'Дноклы', stress: 'дно́клы', short: 'Одноклассники.', meaning: 'Сокращение от «одноклассники». Часто используется в переписке.', etymology: 'Сокращение и искажение слова «одноклассники».', examples: ['Встретился с дноклами.', 'Дноклы зовут на вечеринку.'], synonyms: ['Одноклассники', 'Школьные друзья'], related: ['Днокл'], popularity: 59, date: '2024-02-05' },
    { id: 'hater', word: 'Хейтер', stress: 'хе́йтер', short: 'Ненавистник, агрессивный критик.', meaning: 'Человек, который постоянно выражает негатив, ненависть к кому-то в интернете.', etymology: 'От англ. hater — ненавистник.', examples: ['У каждого популярного блогера есть хейтеры.', 'Хейтеры будут писать гадости.'], synonyms: ['Недоброжелатель', 'Критикан'], related: ['Хейт', 'Хейтить'], popularity: 74, date: '2023-10-20' },
    { id: 'easykatka', word: 'Изи-катка', stress: 'и́зи-ка́тка', short: 'Лёгкая игра, лёгкая победа.', meaning: 'В компьютерных играх: матч, который дался без труда, победа.', etymology: 'От англ. easy + рус. катка (игра).', examples: ['Сегодня были только изи-катки.', 'Слили изи-катку из-за новичка.'], synonyms: ['Лёгкая победа', 'Прогулка'], related: ['Изи', 'Катка'], popularity: 71, date: '2023-12-15' },
    { id: 'gamat', word: 'Гамать', stress: 'гама́ть', short: 'Играть в видеоигры.', meaning: 'Проводить время за компьютерными или мобильными играми.', etymology: 'От англ. game — игра.', examples: ['Люблю погамать вечером.', 'Он гамает целыми днями.'], synonyms: ['Играть', 'Рубиться'], related: ['Геймер', 'Гамание'], popularity: 76, date: '2023-08-15' },
    { id: 'cringecontent', word: 'Кринж-контент', stress: 'кринж-ко́нтент', short: 'Контент, который вызывает стыд.', meaning: 'Видео, посты, мемы, которые настолько нелепы, что их стыдно смотреть.', etymology: 'От «кринж» + «контент».', examples: ['ТикТок полон кринж-контента.', 'Это кринж-контент, но я залип.'], synonyms: ['Стыдный контент'], related: ['Кринж', 'Кринжовый'], popularity: 65, date: '2024-03-10' },
    { id: 'zalyot', word: 'Залететь', stress: 'залете́ть', short: 'Внезапно стать популярным; также забеременеть.', meaning: 'Два значения: 1) неожиданно попасть в тренды, стать вирусным; 2) забеременеть (незапланированно).', etymology: 'От глагола «залететь» — попасть внутрь.', examples: ['Его видео залетело в реки.', 'Осторожнее, а то залетишь.'], synonyms: ['Попасть', 'Влететь'], related: ['Залёт'], popularity: 57, date: '2024-02-28' },
    { id: 'force', word: 'Форсить', stress: 'фо́рсить', short: 'Активно продвигать, навязывать.', meaning: 'Пытаться сделать что-то популярным, постоянно о чём-то говорить, продвигать.', etymology: 'От англ. force — заставлять, продавливать.', examples: ['Он форсит свой канал везде.', 'Не надо форсить эту тему.'], synonyms: ['Продвигать', 'Навязывать'], related: ['Форс', 'Форсануть'], popularity: 70, date: '2023-11-28' }
];

let currentUser = JSON.parse(localStorage.getItem('currentUser'));

// Рейтинги
function getRating(wordId) {
    const ratings = JSON.parse(localStorage.getItem('ratings') || '{}');
    return ratings[wordId] || 0;
}

function updateRating(wordId, delta) {
    const ratings = JSON.parse(localStorage.getItem('ratings') || '{}');
    ratings[wordId] = (ratings[wordId] || 0) + delta;
    localStorage.setItem('ratings', JSON.stringify(ratings));
}

// Поиск
function searchWords(query) {
    if (!query) return [];
    const lower = query.toLowerCase();
    return wordsDB.filter(w => w.word.toLowerCase().includes(lower) || w.meaning.toLowerCase().includes(lower));
}

function getWordById(id) {
    return wordsDB.find(w => w.id === id);
}

function getTopWords(limit = 5) {
    return [...wordsDB].sort((a,b) => b.popularity - a.popularity).slice(0, limit);
}

function getLatestWords(limit = 5) {
    return [...wordsDB].sort((a,b) => new Date(b.date) - new Date(a.date)).slice(0, limit);
}

function wordOfTheDay() {
    const top = getTopWords(3);
    return top[Math.floor(Math.random() * top.length)];
}

// UI пользователя
function updateUserUI() {
    const userMenu = document.getElementById('user-menu');
    if (!userMenu) return;
    if (currentUser) {
        userMenu.innerHTML = `<span>👤 ${currentUser.name}</span> <button onclick="logout()">Выйти</button>`;
    } else {
        userMenu.innerHTML = `<button onclick="openModal('login')">Вход</button> <button onclick="openModal('register')">Регистрация</button>`;
    }
}

function logout() {
    localStorage.removeItem('currentUser');
    currentUser = null;
    updateUserUI();
    closeModals();
}

// Модалки
function openModal(type) {
    document.getElementById('loginModal')?.classList.toggle('active', type === 'login');
    document.getElementById('registerModal')?.classList.toggle('active', type === 'register');
}

function closeModals() {
    document.getElementById('loginModal')?.classList.remove('active');
    document.getElementById('registerModal')?.classList.remove('active');
}

// Обработка форм входа/регистрации
document.addEventListener('submit', (e) => {
    if (e.target.id === 'loginForm') {
        e.preventDefault();
        const email = document.getElementById('loginEmail').value;
        const password = document.getElementById('loginPassword').value;
        if (email && password) {
            currentUser = { name: email.split('@')[0], email };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateUserUI();
            closeModals();
        } else alert('Введите email и пароль');
    }
    if (e.target.id === 'registerForm') {
        e.preventDefault();
        const name = document.getElementById('regName').value;
        const email = document.getElementById('regEmail').value;
        const password = document.getElementById('regPassword').value;
        if (name && email && password) {
            currentUser = { name, email };
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            updateUserUI();
            closeModals();
        } else alert('Заполните все поля');
    }
});

// Функция перехода на страницу слова
function showWord(id) {
    window.location.href = 'word.html?id=' + id;
}

// Копирование текста
function copyText(text) {
    navigator.clipboard.writeText(text).then(() => alert('Скопировано!'));
}

// Озвучка
function speakWord(text) {
    if (!window.speechSynthesis) return alert('Озвучка не поддерживается');
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'ru-RU';
    window.speechSynthesis.speak(utterance);
}

// Оценка слова
function rateWord(id, delta) {
    if (!currentUser) return alert('Войдите, чтобы оценивать');
    updateRating(id, delta);
    const ratingSpan = document.getElementById('rating-value');
    if (ratingSpan) ratingSpan.innerText = getRating(id);
}

// Глобальный поиск на главной
function searchGlobal() {
    const query = document.getElementById('searchInput')?.value.trim();
    if (!query) return;
    const results = searchWords(query);
    if (results.length) showWord(results[0].id);
    else alert('Ничего не найдено');
}

// Фильтрация каталога
function filterCatalog() {
    const query = document.getElementById('catalogSearch')?.value.toLowerCase();
    if (!query) return;
    const cards = document.querySelectorAll('#catalog-grid .word-card');
    cards.forEach(card => {
        const title = card.querySelector('h3').innerText.toLowerCase();
        card.style.display = title.includes(query) ? 'block' : 'none';
    });
}

// Сортировка каталога
function sortCatalog() {
    const sort = document.getElementById('sortSelect')?.value;
    const grid = document.getElementById('catalog-grid');
    if (!grid) return;
    const cards = Array.from(grid.children);
    if (sort === 'abc') {
        cards.sort((a,b) => a.querySelector('h3').innerText.localeCompare(b.querySelector('h3').innerText));
    } else if (sort === 'new') {
        cards.reverse(); // упрощённо
    } else if (sort === 'popular') {
        cards.sort((a,b) => {
            const popA = parseInt(a.querySelector('.word-meta').innerText.replace('👍 ',''));
            const popB = parseInt(b.querySelector('.word-meta').innerText.replace('👍 ',''));
            return popB - popA;
        });
    }
    grid.innerHTML = '';
    cards.forEach(c => grid.appendChild(c));
}

// Генерация капчи
function generateCaptcha() {
    const captchaSpan = document.getElementById('captcha-question');
    if (!captchaSpan) return;
    const num1 = Math.floor(Math.random() * 10);
    const num2 = Math.floor(Math.random() * 10);
    captchaSpan.innerText = `${num1} + ${num2} =`;
    window.captchaAnswer = num1 + num2;
}

// Инициализация страниц
document.addEventListener('DOMContentLoaded', () => {
    updateUserUI();
    generateCaptcha();

    // Главная страница
    if (document.getElementById('word-of-day')) {
        const word = wordOfTheDay();
        document.getElementById('word-of-day').innerHTML = `<h3>${word.word}</h3><p>${word.short}</p><a href="word.html?id=${word.id}">Подробнее →</a>`;
        document.getElementById('latest-words').innerHTML = getLatestWords().map(w => 
            `<div class="word-card" onclick="showWord('${w.id}')"><h3>${w.word}</h3><p>${w.short}</p><div class="word-meta">📅 ${new Date(w.date).toLocaleDateString()}</div></div>`
        ).join('');
        document.getElementById('top-words').innerHTML = getTopWords().map(w => 
            `<div class="word-card" onclick="showWord('${w.id}')"><h3>${w.word}</h3><p>${w.short}</p><div class="word-meta">👁️ ${w.popularity}</div></div>`
        ).join('');
    }

    // Каталог
    if (document.getElementById('catalog-grid')) {
        const grid = document.getElementById('catalog-grid');
        grid.innerHTML = wordsDB.map(w => 
            `<div class="word-card" onclick="showWord('${w.id}')"><h3>${w.word}</h3><p>${w.short}</p><div class="word-meta">👍 ${getRating(w.id)}</div></div>`
        ).join('');
    }

    // Страница отдельного слова
    if (document.getElementById('word-page')) {
        const params = new URLSearchParams(window.location.search);
        const id = params.get('id');
        const word = getWordById(id);
        if (!word) {
            document.getElementById('word-page').innerHTML = '<p>Слово не найдено</p>';
            return;
        }
        document.getElementById('word-page').innerHTML = `
            <div class="word-page">
                <div class="word-header">
                    <h1>${word.word}</h1>
                    <span class="stress">${word.stress}</span>
                </div>
                <div class="rating-section">
                    <span>Рейтинг: <span id="rating-value" data-id="${word.id}">${getRating(id)}</span></span>
                    <div class="rating-buttons">
                        <button onclick="rateWord('${word.id}', 1)">👍</button>
                        <button onclick="rateWord('${word.id}', -1)">👎</button>
                    </div>
                    <button class="copy-btn" onclick="copyText('${word.meaning.replace(/'/g, "\\'")}')">📋 Копировать значение</button>
                    <button class="speak-btn" onclick="speakWord('${word.word}')">🔊 Озвучить</button>
                </div>
                <div class="meaning"><h2>Значение</h2><p>${word.meaning}</p></div>
                <div class="etymology"><h2>Этимология</h2><p>${word.etymology}</p></div>
                <div class="examples"><h2>Примеры</h2>${word.examples.map(ex => `<blockquote>${ex}</blockquote>`).join('')}</div>
                <div class="synonyms"><h2>Синонимы</h2><p>${word.synonyms.join(' · ')}</p></div>
                <div class="related"><h2>Связанные слова</h2><p>${word.related.map(r => `<a href="word.html?id=${r.toLowerCase()}">${r}</a>`).join(' · ')}</p></div>
            </div>
        `;
    }

    // Предложить слово
    const suggestForm = document.getElementById('suggest-form');
    if (suggestForm) {
        suggestForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const word = document.getElementById('suggest-word').value;
            const meaning = document.getElementById('suggest-meaning').value;
            const example = document.getElementById('suggest-example').value;
            const source = document.getElementById('suggest-source').value;
            const captchaUser = parseInt(document.getElementById('captcha').value);
            if (captchaUser !== window.captchaAnswer) return alert('Неверная капча');
            const suggests = JSON.parse(localStorage.getItem('suggests') || '[]');
            suggests.push({ word, meaning, example, source, date: new Date().toISOString() });
            localStorage.setItem('suggests', JSON.stringify(suggests));
            alert('Спасибо! Отправлено на модерацию.');
            e.target.reset();
            generateCaptcha();
        });
    }

    // Контактная форма
    const contactForm = document.getElementById('contactForm');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            alert('Спасибо за сообщение! Мы ответим вам в ближайшее время (в демо-версии письмо не отправляется).');
            e.target.reset();
        });
    }

    // Поиск с подсказками на главной
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim();
            const sugg = document.getElementById('suggestions');
            if (query.length < 2) { sugg.innerHTML = ''; return; }
            const results = searchWords(query);
            sugg.innerHTML = results.map(w => `<div class="suggestion-item" onclick="showWord('${w.id}')">${w.word} — ${w.short}</div>`).join('');
        });
    }
});

// Закрытие модалок по клику вне
window.onclick = (e) => {
    if (e.target.classList.contains('modal')) closeModals();
};