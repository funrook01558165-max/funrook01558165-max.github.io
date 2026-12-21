// 🎓 Школьная программа: главы «вопрос? = ответ» (каждый вопрос кончается знаком «?»)
// 🇷🇺 10–11 класс (ЕГЭ) и 🇺🇸 High School (9–12). Можно дописывать свои строки.
window.JM_SCHOOL = [
// ===================== 🇷🇺 МАТЕМАТИКА 10–11 =====================
{ id: 'ru_alg', grp: '🇷🇺 Школа · 10–11 класс', icon: '📐', t: 'Алгебра 10–11', d: 'Степени, корни, логарифмы, прогрессии, уравнения', text: `
Чему равно a в нулевой степени? = 1 (если a ≠ 0).
Чему равно a в степени минус n? = 1/aⁿ. Например, 2⁻³ = 1/8.
Как умножить степени с одинаковым основанием? = Показатели складываются: aᵐ · aⁿ = aᵐ⁺ⁿ.
Как разделить степени с одинаковым основанием? = Показатели вычитаются: aᵐ : aⁿ = aᵐ⁻ⁿ.
Как возвести степень в степень? = Показатели перемножаются: (aᵐ)ⁿ = aᵐⁿ.
Что такое дробная степень a^(m/n)? = Это корень n-й степени из aᵐ. Например, 8^(1/3) = 2.
Что такое арифметический квадратный корень из a? = Неотрицательное число, квадрат которого равен a. √25 = 5.
Чему равен корень из a²? = |a| — модуль a.
Как перемножить корни? = √a · √b = √(ab) при a ≥ 0, b ≥ 0.
Что такое модуль числа? = Расстояние от числа до нуля: |a| = a при a ≥ 0 и |a| = −a при a < 0.
Формула квадрата суммы? = (a + b)² = a² + 2ab + b².
Формула квадрата разности? = (a − b)² = a² − 2ab + b².
Формула разности квадратов? = a² − b² = (a − b)(a + b).
Формула суммы кубов? = a³ + b³ = (a + b)(a² − ab + b²).
Формула разности кубов? = a³ − b³ = (a − b)(a² + ab + b²).
Как решить квадратное уравнение ax² + bx + c = 0? = Найти дискриминант D = b² − 4ac. Если D > 0 — два корня x = (−b ± √D) / 2a; D = 0 — один корень; D < 0 — действительных корней нет.
Что такое теорема Виета? = Для x² + px + q = 0: сумма корней x₁ + x₂ = −p, произведение x₁ · x₂ = q.
Как разложить квадратный трёхчлен на множители? = ax² + bx + c = a(x − x₁)(x − x₂), где x₁ и x₂ — корни.
Что такое логарифм? = logₐb — это степень, в которую нужно возвести a, чтобы получить b. log₂8 = 3, потому что 2³ = 8.
Какие ограничения у логарифма logₐb? = a > 0, a ≠ 1, b > 0.
Основное логарифмическое тождество? = a^(logₐb) = b.
Логарифм произведения? = logₐ(xy) = logₐx + logₐy.
Логарифм частного? = logₐ(x/y) = logₐx − logₐy.
Логарифм степени? = logₐ(xⁿ) = n · logₐx.
Формула перехода к новому основанию? = logₐb = log_c b / log_c a.
Что такое натуральный логарифм? = ln x — логарифм по основанию e ≈ 2,718.
Что такое десятичный логарифм? = lg x — логарифм по основанию 10.
Как решать показательное уравнение aˣ = aᵇ? = Приравнять показатели: x = b (при a > 0, a ≠ 1).
Как решать показательное неравенство aˣ > aᵇ? = Если a > 1 — знак сохраняется: x > b. Если 0 < a < 1 — знак меняется: x < b.
Как решать логарифмическое неравенство logₐx > logₐb? = При a > 1: x > b; при 0 < a < 1: 0 < x < b. Не забыть ОДЗ: x > 0.
Что такое ОДЗ? = Область допустимых значений — все x, при которых выражение имеет смысл (нет деления на 0, корня из отрицательного, логарифма от неположительного).
Что такое арифметическая прогрессия? = Последовательность, где каждый член больше предыдущего на одно и то же число d (разность).
Формула n-го члена арифметической прогрессии? = aₙ = a₁ + (n − 1)d.
Сумма n членов арифметической прогрессии? = Sₙ = (a₁ + aₙ) · n / 2.
Что такое геометрическая прогрессия? = Последовательность, где каждый член равен предыдущему, умноженному на одно и то же число q (знаменатель).
Формула n-го члена геометрической прогрессии? = bₙ = b₁ · qⁿ⁻¹.
Сумма n членов геометрической прогрессии? = Sₙ = b₁(qⁿ − 1) / (q − 1), при q ≠ 1.
Сумма бесконечно убывающей геометрической прогрессии? = S = b₁ / (1 − q), при |q| < 1.
Что такое метод интервалов? = Способ решать неравенства: найти нули, отметить их на прямой, определить знак на каждом промежутке и выбрать нужные.
Как найти процент от числа? = Умножить число на процент и разделить на 100: 15% от 200 = 200 · 15 / 100 = 30.
Как увеличить число на p процентов? = Умножить на (1 + p/100). Например, 200 + 10% = 200 · 1,1 = 220.
Формула сложных процентов? = S = S₀ · (1 + p/100)ⁿ, где n — число периодов.
Что такое вероятность события? = Число благоприятных исходов, делённое на число всех равновозможных исходов. P от 0 до 1.
Чему равна вероятность противоположного события? = P(не A) = 1 − P(A).
Вероятность двух независимых событий одновременно? = Их вероятности перемножаются: P(A и B) = P(A) · P(B).
Что такое факториал n!? = Произведение всех натуральных чисел от 1 до n. 5! = 120, а 0! = 1.
Сколько способов переставить n предметов? = n! (число перестановок).
Формула числа сочетаний? = C(n, k) = n! / (k! (n − k)!) — сколько способов выбрать k предметов из n без учёта порядка.
` },
{ id: 'ru_trig', grp: '🇷🇺 Школа · 10–11 класс', icon: '📐', t: 'Тригонометрия', d: 'sin, cos, tg, формулы, уравнения', text: `
Что такое синус острого угла в прямоугольном треугольнике? = Отношение противолежащего катета к гипотенузе.
Что такое косинус острого угла? = Отношение прилежащего катета к гипотенузе.
Что такое тангенс острого угла? = Отношение противолежащего катета к прилежащему: tg α = sin α / cos α.
Что такое котангенс? = ctg α = cos α / sin α = 1 / tg α.
Сколько радиан в 180 градусах? = π радиан.
Как перевести градусы в радианы? = Умножить на π/180. Например, 60° = π/3.
Основное тригонометрическое тождество? = sin²α + cos²α = 1.
Чему равны sin 30° и cos 30°? = sin 30° = 1/2, cos 30° = √3/2.
Чему равны sin 45° и cos 45°? = Оба равны √2/2.
Чему равны sin 60° и cos 60°? = sin 60° = √3/2, cos 60° = 1/2.
Чему равны tg 30°, tg 45°, tg 60°? = tg 30° = √3/3, tg 45° = 1, tg 60° = √3.
Чему равны sin 90° и cos 90°? = sin 90° = 1, cos 90° = 0.
Синус двойного угла? = sin 2α = 2 sin α cos α.
Косинус двойного угла? = cos 2α = cos²α − sin²α = 2cos²α − 1 = 1 − 2sin²α.
Синус суммы? = sin(α + β) = sin α cos β + cos α sin β.
Косинус суммы? = cos(α + β) = cos α cos β − sin α sin β.
Чётность синуса и косинуса? = Синус нечётный: sin(−α) = −sin α. Косинус чётный: cos(−α) = cos α.
Какой период у синуса и косинуса? = 2π.
Какой период у тангенса? = π.
Как связаны tg и cos (формула 1 + tg²)? = 1 + tg²α = 1 / cos²α.
Знаки синуса по четвертям? = sin > 0 в I и II четвертях, sin < 0 в III и IV.
Знаки косинуса по четвертям? = cos > 0 в I и IV четвертях, cos < 0 в II и III.
Как решить уравнение sin x = a? = При |a| ≤ 1: x = (−1)ⁿ arcsin a + πn, n — целое. При |a| > 1 решений нет.
Как решить уравнение cos x = a? = При |a| ≤ 1: x = ± arccos a + 2πn, n — целое.
Как решить уравнение tg x = a? = x = arctg a + πn, n — целое.
Решения уравнения sin x = 0? = x = πn.
Решения уравнения cos x = 0? = x = π/2 + πn.
Что такое формулы приведения? = Формулы для sin и cos углов вида π/2 ± α, π ± α и т.д. Например, sin(π/2 − α) = cos α, sin(π − α) = sin α.
Что такое теорема синусов? = a / sin A = b / sin B = c / sin C = 2R, где R — радиус описанной окружности.
Что такое теорема косинусов? = c² = a² + b² − 2ab · cos C.
` },
{ id: 'ru_calc', grp: '🇷🇺 Школа · 10–11 класс', icon: '📈', t: 'Функции и производная', d: 'Графики, производная, экстремумы, интеграл', text: `
Что такое функция? = Правило, по которому каждому x из области определения соответствует ровно одно y.
Что такое область определения функции? = Все значения x, при которых функция имеет смысл.
Что такое область значений функции? = Все значения, которые принимает y.
Как выглядит график линейной функции y = kx + b? = Прямая. k — угловой коэффициент (наклон), b — точка пересечения с осью y.
Как выглядит график y = ax² + bx + c? = Парабола. При a > 0 ветви вверх, при a < 0 — вниз.
Как найти вершину параболы? = x₀ = −b / (2a), потом y₀ подставить в функцию.
Как выглядит график y = k/x? = Гипербола.
Что такое чётная функция? = f(−x) = f(x). График симметричен относительно оси y. Пример: x², cos x.
Что такое нечётная функция? = f(−x) = −f(x). График симметричен относительно начала координат. Пример: x³, sin x.
Что такое производная? = Скорость изменения функции. Геометрически — тангенс угла наклона касательной к графику.
Производная константы? = (C)′ = 0.
Производная x в степени n? = (xⁿ)′ = n · xⁿ⁻¹. Например, (x³)′ = 3x².
Производная корня из x? = (√x)′ = 1 / (2√x).
Производная sin x и cos x? = (sin x)′ = cos x, (cos x)′ = −sin x.
Производная tg x? = (tg x)′ = 1 / cos²x.
Производная eˣ? = (eˣ)′ = eˣ.
Производная aˣ? = (aˣ)′ = aˣ · ln a.
Производная ln x? = (ln x)′ = 1/x.
Производная суммы? = (u + v)′ = u′ + v′.
Производная произведения? = (uv)′ = u′v + uv′.
Производная частного? = (u/v)′ = (u′v − uv′) / v².
Производная сложной функции? = (f(g(x)))′ = f′(g(x)) · g′(x). Например, (sin 3x)′ = 3cos 3x.
Уравнение касательной к графику? = y = f(x₀) + f′(x₀)(x − x₀).
Как по производной понять, что функция растёт? = Если f′(x) > 0 на промежутке — функция возрастает, если f′(x) < 0 — убывает.
Что такое точка экстремума? = Точка максимума или минимума. В ней производная равна нулю (или не существует) и меняет знак.
Как отличить максимум от минимума? = Если f′ меняет знак с + на − — максимум. С − на + — минимум.
Как найти наибольшее значение функции на отрезке? = Найти значения в критических точках внутри отрезка и на концах, выбрать наибольшее.
Каков физический смысл производной? = Производная координаты по времени — скорость, производная скорости — ускорение.
Что такое первообразная? = Функция F, у которой F′(x) = f(x).
Первообразная xⁿ? = xⁿ⁺¹ / (n + 1) + C, при n ≠ −1.
Первообразная 1/x? = ln|x| + C.
Первообразная sin x и cos x? = ∫sin x dx = −cos x + C, ∫cos x dx = sin x + C.
Формула Ньютона — Лейбница? = Определённый интеграл от a до b равен F(b) − F(a).
Как найти площадь под графиком? = Это определённый интеграл функции на отрезке (если функция неотрицательна).
` },
{ id: 'ru_geom', grp: '🇷🇺 Школа · 10–11 класс', icon: '📏', t: 'Геометрия', d: 'Планиметрия и стереометрия: формулы', text: `
Что такое теорема Пифагора? = В прямоугольном треугольнике квадрат гипотенузы равен сумме квадратов катетов: c² = a² + b².
Чему равна сумма углов треугольника? = 180°.
Чему равна сумма углов выпуклого n-угольника? = 180° · (n − 2).
Площадь треугольника через основание и высоту? = S = a · h / 2.
Площадь треугольника через две стороны и угол? = S = ½ · a · b · sin C.
Что такое формула Герона? = S = √(p(p − a)(p − b)(p − c)), где p — полупериметр.
Площадь прямоугольного треугольника? = Половина произведения катетов: S = ab / 2.
Площадь параллелограмма? = S = a · h, или S = a · b · sin α.
Площадь трапеции? = Полусумма оснований на высоту: S = (a + b) · h / 2.
Площадь ромба через диагонали? = S = d₁ · d₂ / 2.
Длина окружности? = C = 2πR.
Площадь круга? = S = πR².
Что такое средняя линия треугольника? = Отрезок между серединами двух сторон. Она параллельна третьей стороне и равна её половине.
Что такое средняя линия трапеции? = Отрезок между серединами боковых сторон, равный полусумме оснований.
Что такое медиана треугольника? = Отрезок из вершины к середине противоположной стороны. Медианы пересекаются в одной точке и делятся ей 2 : 1 от вершины.
Что такое биссектриса? = Луч или отрезок, делящий угол пополам.
Что такое высота треугольника? = Перпендикуляр из вершины на прямую, содержащую противоположную сторону.
Признаки подобия треугольников? = По двум углам; по двум сторонам и углу между ними; по трём пропорциональным сторонам.
Как относятся площади подобных фигур? = Как квадрат коэффициента подобия k².
Что такое вписанный угол? = Угол с вершиной на окружности. Он равен половине центрального угла, опирающегося на ту же дугу.
Какой угол опирается на диаметр? = Прямой — 90°.
Радиус описанной окружности прямоугольного треугольника? = Половина гипотенузы.
Радиус вписанной окружности треугольника? = r = S / p, где p — полупериметр.
Что такое вектор? = Направленный отрезок: у него есть длина и направление.
Длина вектора с координатами (x; y)? = √(x² + y²).
Скалярное произведение векторов? = a · b = |a| · |b| · cos φ = x₁x₂ + y₁y₂.
Когда векторы перпендикулярны? = Когда их скалярное произведение равно нулю.
Расстояние между точками (x₁; y₁) и (x₂; y₂)? = d = √((x₂ − x₁)² + (y₂ − y₁)²).
Объём прямоугольного параллелепипеда? = V = a · b · c.
Объём куба? = V = a³.
Объём призмы? = V = S(основания) · h.
Объём пирамиды? = V = ⅓ · S(основания) · h.
Объём цилиндра? = V = πR²h.
Площадь боковой поверхности цилиндра? = S = 2πRh.
Объём конуса? = V = ⅓ · πR²h.
Площадь боковой поверхности конуса? = S = πRl, где l — образующая.
Объём шара? = V = 4/3 · πR³.
Площадь сферы? = S = 4πR².
Диагональ куба со стороной a? = a√3.
Диагональ прямоугольного параллелепипеда? = d = √(a² + b² + c²).
` },
// ===================== 🇷🇺 ФИЗИКА 10–11 =====================
{ id: 'ru_mech', grp: '🇷🇺 Школа · 10–11 класс', icon: '⚛️', t: 'Физика: механика', d: 'Движение, силы, законы Ньютона, энергия', text: `
Что такое скорость? = Физическая величина, показывающая, какой путь тело проходит за единицу времени: v = s / t. Единица — м/с.
Как перевести км/ч в м/с? = Разделить на 3,6. Например, 72 км/ч = 20 м/с.
Что такое ускорение? = Быстрота изменения скорости: a = (v − v₀) / t. Единица — м/с².
Скорость при равноускоренном движении? = v = v₀ + at.
Перемещение при равноускоренном движении? = s = v₀t + at²/2.
Формула без времени для равноускоренного движения? = v² − v₀² = 2as.
Чему равно ускорение свободного падения? = g ≈ 9,8 м/с² (в задачах часто берут 10 м/с²).
Ускорение при движении по окружности? = Центростремительное: a = v² / R.
Что такое период и частота? = Период T — время одного оборота. Частота ν = 1/T — число оборотов в секунду (Гц).
Первый закон Ньютона? = Если на тело не действуют силы (или они уравновешены), оно покоится или движется равномерно и прямолинейно.
Второй закон Ньютона? = F = ma. Ускорение тела пропорционально равнодействующей силе и обратно пропорционально массе.
Третий закон Ньютона? = Тела действуют друг на друга с равными по модулю и противоположными по направлению силами.
Что такое сила тяжести? = F = mg — сила, с которой Земля притягивает тело.
Закон всемирного тяготения? = F = G · m₁m₂ / r², где G ≈ 6,67 · 10⁻¹¹ Н·м²/кг².
Что такое вес тела? = Сила, с которой тело давит на опору или растягивает подвес. В покое вес равен mg.
Что такое невесомость? = Состояние, когда вес тела равен нулю — например, при свободном падении.
Закон Гука? = F = kx — сила упругости пропорциональна удлинению пружины, k — жёсткость.
Сила трения скольжения? = F = μN, где μ — коэффициент трения, N — сила нормального давления.
Что такое импульс тела? = p = mv. Единица — кг·м/с.
Закон сохранения импульса? = В замкнутой системе суммарный импульс тел не меняется.
Что такое механическая работа? = A = F · s · cos α. Единица — джоуль (Дж).
Что такое мощность? = N = A / t. Единица — ватт (Вт).
Кинетическая энергия? = Eк = mv² / 2.
Потенциальная энергия тела над землёй? = Eп = mgh.
Потенциальная энергия пружины? = Eп = kx² / 2.
Закон сохранения механической энергии? = В замкнутой системе без трения сумма кинетической и потенциальной энергии постоянна.
Что такое КПД? = η = A(полезная) / A(затраченная) · 100%. КПД всегда меньше 100%.
Что такое давление? = p = F / S. Единица — паскаль (Па).
Давление жидкости на глубине? = p = ρgh.
Закон Архимеда? = На тело в жидкости действует выталкивающая сила, равная весу вытесненной жидкости: F = ρж · g · V.
Когда тело плавает? = Когда сила Архимеда равна силе тяжести — например, если плотность тела меньше плотности жидкости.
Что такое момент силы? = M = F · l, где l — плечо силы (кратчайшее расстояние от оси до линии действия силы).
Условие равновесия рычага? = F₁l₁ = F₂l₂ — моменты сил равны.
Период математического маятника? = T = 2π√(l / g).
Период пружинного маятника? = T = 2π√(m / k).
Что такое механическая волна? = Распространение колебаний в среде. Скорость волны v = λν, где λ — длина волны.
Что такое звук? = Механическая волна частотой примерно от 20 Гц до 20 000 Гц.
` },
{ id: 'ru_phys2', grp: '🇷🇺 Школа · 10–11 класс', icon: '⚡', t: 'Физика: тепло, электричество, свет, атом', d: 'МКТ, термодинамика, ток, магнетизм, оптика', text: `
Что такое температура по Кельвину? = T = t(°C) + 273. Абсолютный ноль — 0 К ≈ −273 °C.
Уравнение Менделеева — Клапейрона? = pV = (m/M)RT = νRT, где R ≈ 8,31 Дж/(моль·К).
Что такое количество вещества? = ν = m / M, измеряется в молях. В 1 моле ≈ 6,02 · 10²³ частиц (число Авогадро).
Средняя кинетическая энергия молекулы газа? = E = 3/2 · kT, где k ≈ 1,38 · 10⁻²³ Дж/К — постоянная Больцмана.
Что такое изотермический процесс? = Процесс при постоянной температуре: pV = const (закон Бойля — Мариотта).
Что такое изобарный процесс? = Процесс при постоянном давлении: V/T = const.
Что такое изохорный процесс? = Процесс при постоянном объёме: p/T = const.
Количество теплоты при нагревании? = Q = cm(t₂ − t₁), где c — удельная теплоёмкость.
Теплота плавления? = Q = λm, где λ — удельная теплота плавления.
Теплота парообразования? = Q = Lm, где L — удельная теплота парообразования.
Теплота сгорания топлива? = Q = qm.
Первый закон термодинамики? = Q = ΔU + A — теплота идёт на изменение внутренней энергии и на работу газа.
КПД тепловой машины? = η = (Q₁ − Q₂) / Q₁. Максимальный (цикл Карно): η = (T₁ − T₂) / T₁.
Закон Кулона? = F = k · |q₁q₂| / r², где k ≈ 9 · 10⁹ Н·м²/Кл².
Что такое напряжённость электрического поля? = E = F / q — сила, действующая на единичный заряд.
Что такое электрический ток? = Упорядоченное движение заряженных частиц. Сила тока I = q / t, единица — ампер (А).
Закон Ома для участка цепи? = I = U / R.
Закон Ома для полной цепи? = I = ε / (R + r), где ε — ЭДС, r — внутреннее сопротивление.
Сопротивление проводника? = R = ρl / S, где ρ — удельное сопротивление.
Последовательное соединение резисторов? = R = R₁ + R₂, ток одинаковый, напряжения складываются.
Параллельное соединение резисторов? = 1/R = 1/R₁ + 1/R₂, напряжение одинаковое, токи складываются.
Работа и мощность тока? = A = UIt, P = UI = I²R = U²/R.
Закон Джоуля — Ленца? = Q = I²Rt — теплота, выделяемая током.
Что такое электроёмкость конденсатора? = C = q / U. Единица — фарад (Ф). Энергия конденсатора W = CU²/2.
Что такое сила Ампера? = Сила, действующая на проводник с током в магнитном поле: F = BIl · sin α.
Что такое сила Лоренца? = Сила, действующая на движущийся заряд в магнитном поле: F = qvB · sin α.
Что такое электромагнитная индукция? = Возникновение тока в замкнутом контуре при изменении магнитного потока через него. ЭДС = −ΔΦ / Δt.
Что такое правило Ленца? = Индукционный ток направлен так, чтобы мешать изменению магнитного потока, которое его вызвало.
Формула Томсона? = Период колебаний в контуре: T = 2π√(LC).
Какая скорость света в вакууме? = c ≈ 3 · 10⁸ м/с.
Закон отражения света? = Угол падения равен углу отражения.
Закон преломления света? = n₁ sin α = n₂ sin β. Показатель преломления n = c / v.
Что такое полное внутреннее отражение? = Когда свет из оптически более плотной среды падает под углом больше предельного и полностью отражается. sin α(пред) = 1/n.
Формула тонкой линзы? = 1/F = 1/d + 1/f, где d — расстояние до предмета, f — до изображения.
Что такое оптическая сила линзы? = D = 1/F, измеряется в диоптриях (дптр).
Что такое дисперсия света? = Разложение белого света на цвета, потому что показатель преломления зависит от длины волны.
Энергия фотона? = E = hν = hc/λ, где h ≈ 6,63 · 10⁻³⁴ Дж·с — постоянная Планка.
Уравнение Эйнштейна для фотоэффекта? = hν = A(выхода) + mv²/2.
Из чего состоит атом? = Из положительного ядра (протоны и нейтроны) и электронов вокруг него.
Что такое изотопы? = Атомы одного элемента с одинаковым числом протонов, но разным числом нейтронов.
Что такое альфа-, бета- и гамма-излучение? = α — ядра гелия, β — электроны, γ — электромагнитное излучение высокой энергии.
Что такое период полураспада? = Время, за которое распадается половина радиоактивных ядер. N = N₀ · 2^(−t/T).
Формула Эйнштейна о связи массы и энергии? = E = mc².
` },
// ===================== 🇺🇸 HIGH SCHOOL MATH =====================
{ id: 'us_alg', grp: '🇺🇸 High School · 9–12', lang: 'en', icon: '📐', t: 'Algebra 1 & 2', d: 'Equations, slope, quadratics, exponents, logs', text: `
What is a variable? = A letter that stands for an unknown number, like x.
What is the order of operations? = PEMDAS: Parentheses, Exponents, Multiplication and Division (left to right), Addition and Subtraction (left to right).
What is slope? = The steepness of a line: m = (y₂ − y₁) / (x₂ − x₁), "rise over run".
What is slope-intercept form? = y = mx + b, where m is the slope and b is the y-intercept.
What is point-slope form? = y − y₁ = m(x − x₁).
What is standard form of a line? = Ax + By = C.
What is the slope of a horizontal line? = Zero.
What is the slope of a vertical line? = Undefined.
How are slopes of parallel lines related? = Parallel lines have equal slopes.
How are slopes of perpendicular lines related? = They are negative reciprocals: m₁ · m₂ = −1.
How do you solve a system of two linear equations? = By graphing, substitution or elimination. The solution is the point where the lines meet.
What is a function? = A rule that gives exactly one output for each input.
What is the vertical line test? = A graph is a function if no vertical line crosses it more than once.
What is the domain of a function? = All possible input values (x).
What is the range of a function? = All possible output values (y).
What is the quadratic formula? = x = (−b ± √(b² − 4ac)) / 2a for ax² + bx + c = 0.
What is the discriminant? = b² − 4ac. Positive — two real roots, zero — one real root, negative — no real roots (two complex roots).
What is the vertex form of a parabola? = y = a(x − h)² + k, where the vertex is (h, k).
How do you find the axis of symmetry of a parabola? = x = −b / (2a).
What does FOIL mean? = First, Outer, Inner, Last — a way to multiply two binomials.
How do you factor a difference of squares? = a² − b² = (a − b)(a + b).
What is completing the square? = Rewriting x² + bx as (x + b/2)² − (b/2)² to solve or graph a quadratic.
What is the product rule for exponents? = aᵐ · aⁿ = aᵐ⁺ⁿ.
What is the quotient rule for exponents? = aᵐ / aⁿ = aᵐ⁻ⁿ.
What is the power rule for exponents? = (aᵐ)ⁿ = aᵐⁿ.
What is a negative exponent? = a⁻ⁿ = 1 / aⁿ.
What is a zero exponent? = a⁰ = 1 for any a ≠ 0.
What is scientific notation? = Writing a number as a × 10ⁿ with 1 ≤ a < 10. Example: 3,500 = 3.5 × 10³.
What is absolute value? = The distance of a number from zero. |−5| = 5.
How do you solve an absolute value equation |x| = a? = x = a or x = −a (if a ≥ 0).
What happens when you multiply an inequality by a negative number? = You must flip the inequality sign.
What is a polynomial? = A sum of terms like axⁿ with whole-number exponents, e.g. 3x² + 2x − 5.
What is the degree of a polynomial? = The highest exponent of the variable.
What is an exponential function? = y = a · bˣ. If b > 1 it grows, if 0 < b < 1 it decays.
What is the formula for compound interest? = A = P(1 + r/n)^(nt).
What is a logarithm? = log_b(x) = y means bʸ = x. Example: log₂8 = 3.
What is the natural logarithm? = ln x — the logarithm with base e ≈ 2.718.
What are the main log rules? = log(xy) = log x + log y; log(x/y) = log x − log y; log(xⁿ) = n · log x.
What is the change of base formula? = log_b(x) = log x / log b.
What is an arithmetic sequence? = A sequence with a common difference d: aₙ = a₁ + (n − 1)d.
What is a geometric sequence? = A sequence with a common ratio r: aₙ = a₁ · rⁿ⁻¹.
What is the imaginary unit i? = i = √−1, so i² = −1.
What is a complex number? = A number a + bi, where a is the real part and b is the imaginary part.
What is the inverse of a function? = A function that undoes it: f⁻¹(f(x)) = x. Its graph is the reflection over y = x.
What is direct variation? = y = kx — y changes proportionally with x.
What is inverse variation? = y = k / x — when x grows, y shrinks.
` },
{ id: 'us_geo', grp: '🇺🇸 High School · 9–12', lang: 'en', icon: '📏', t: 'Geometry', d: 'Angles, triangles, circles, area, volume', text: `
What is the sum of angles in a triangle? = 180 degrees.
What is the Pythagorean theorem? = In a right triangle a² + b² = c², where c is the hypotenuse.
What are some Pythagorean triples? = 3-4-5, 5-12-13, 8-15-17.
What are the sides of a 45-45-90 triangle? = x, x, x√2.
What are the sides of a 30-60-90 triangle? = x, x√3, 2x (short leg, long leg, hypotenuse).
What does SOH CAH TOA mean? = sin = Opposite/Hypotenuse, cos = Adjacent/Hypotenuse, tan = Opposite/Adjacent.
What are complementary angles? = Two angles that add up to 90 degrees.
What are supplementary angles? = Two angles that add up to 180 degrees.
What are vertical angles? = Opposite angles formed by two crossing lines. They are equal.
What happens when a transversal crosses parallel lines? = Corresponding and alternate interior angles are equal; same-side interior angles add up to 180°.
What are the triangle congruence rules? = SSS, SAS, ASA, AAS and HL (for right triangles). SSA does not prove congruence.
What are the triangle similarity rules? = AA, SAS similarity and SSS similarity.
What is the triangle inequality? = The sum of any two sides of a triangle is greater than the third side.
What is the area of a triangle? = A = ½ · base · height.
What is the area of a rectangle? = A = length · width.
What is the area of a parallelogram? = A = base · height.
What is the area of a trapezoid? = A = ½ (b₁ + b₂) · h.
What is the circumference of a circle? = C = 2πr = πd.
What is the area of a circle? = A = πr².
What is the arc length formula? = Arc length = (θ / 360°) · 2πr.
What is the area of a sector? = (θ / 360°) · πr².
What is an inscribed angle? = An angle with its vertex on the circle. It equals half of its intercepted arc.
What is a tangent line to a circle? = A line that touches the circle at exactly one point. It is perpendicular to the radius at that point.
What is the sum of interior angles of a polygon? = (n − 2) · 180°.
What is the sum of exterior angles of any convex polygon? = 360 degrees.
What is the distance formula? = d = √((x₂ − x₁)² + (y₂ − y₁)²).
What is the midpoint formula? = M = ((x₁ + x₂)/2, (y₁ + y₂)/2).
What is the equation of a circle? = (x − h)² + (y − k)² = r², with center (h, k) and radius r.
What is the volume of a rectangular prism? = V = l · w · h.
What is the volume of a cylinder? = V = πr²h.
What is the volume of a cone? = V = ⅓ πr²h.
What is the volume of a pyramid? = V = ⅓ · B · h, where B is the area of the base.
What is the volume of a sphere? = V = 4/3 · πr³.
What is the surface area of a sphere? = SA = 4πr².
What are the types of transformations? = Translation (slide), reflection (flip), rotation (turn) and dilation (resize).
` },
{ id: 'us_calc', grp: '🇺🇸 High School · 9–12', lang: 'en', icon: '📈', t: 'Precalculus & Calculus', d: 'Trig, unit circle, limits, derivatives, integrals', text: `
How do you convert degrees to radians? = Multiply by π/180. 180° = π radians.
What is the unit circle? = A circle with radius 1 centered at the origin. A point on it is (cos θ, sin θ).
What is the Pythagorean identity? = sin²θ + cos²θ = 1.
What are sin and cos of 30 degrees? = sin 30° = 1/2, cos 30° = √3/2.
What are sin and cos of 45 degrees? = Both are √2/2.
What are sin and cos of 60 degrees? = sin 60° = √3/2, cos 60° = 1/2.
What is the period of sine and cosine? = 2π.
What is the period of tangent? = π.
What is the Law of Sines? = a/sin A = b/sin B = c/sin C.
What is the Law of Cosines? = c² = a² + b² − 2ab cos C.
What is a limit? = The value a function approaches as x gets close to some number.
What is a derivative? = The instantaneous rate of change of a function — the slope of the tangent line.
What is the power rule for derivatives? = d/dx (xⁿ) = n · xⁿ⁻¹.
What is the derivative of a constant? = Zero.
What is the derivative of sin x? = cos x.
What is the derivative of cos x? = −sin x.
What is the derivative of eˣ? = eˣ.
What is the derivative of ln x? = 1/x.
What is the product rule? = (fg)′ = f′g + fg′.
What is the quotient rule? = (f/g)′ = (f′g − fg′) / g².
What is the chain rule? = (f(g(x)))′ = f′(g(x)) · g′(x).
How do you find a maximum or minimum with derivatives? = Set f′(x) = 0, find critical points, then check where f′ changes sign (or use the second derivative).
What does the second derivative tell you? = Concavity: f″ > 0 — concave up (like a cup), f″ < 0 — concave down.
What is an antiderivative? = A function F whose derivative is f.
What is the integral of xⁿ? = xⁿ⁺¹ / (n + 1) + C, for n ≠ −1.
What is the integral of 1/x? = ln|x| + C.
What is the Fundamental Theorem of Calculus? = The integral of f from a to b equals F(b) − F(a), where F is an antiderivative of f.
What does a definite integral represent? = The signed area between the graph and the x-axis.
What is velocity in calculus? = The derivative of position with respect to time.
What is acceleration in calculus? = The derivative of velocity (the second derivative of position).
` },
// ===================== 🇺🇸 HIGH SCHOOL PHYSICS =====================
{ id: 'us_phys', grp: '🇺🇸 High School · 9–12', lang: 'en', icon: '⚛️', t: 'Physics', d: 'Motion, forces, energy, waves, electricity', text: `
What is the difference between speed and velocity? = Speed is how fast something moves; velocity is speed with a direction.
What is the formula for average velocity? = v = Δx / Δt.
What is acceleration? = The rate of change of velocity: a = Δv / Δt. Unit: m/s².
What are the kinematic equations? = v = v₀ + at; Δx = v₀t + ½at²; v² = v₀² + 2aΔx.
What is the acceleration due to gravity on Earth? = About 9.8 m/s².
What is projectile motion? = Motion with constant horizontal velocity and constant downward acceleration g.
What is Newton's first law? = An object stays at rest or keeps moving at constant velocity unless a net force acts on it (inertia).
What is Newton's second law? = F = ma — net force equals mass times acceleration.
What is Newton's third law? = For every action there is an equal and opposite reaction.
What is the unit of force? = The newton (N): 1 N = 1 kg·m/s².
What is weight? = The force of gravity on an object: W = mg.
What is the difference between mass and weight? = Mass is the amount of matter (kg); weight is the gravity force (N). Mass is the same on the Moon, weight is smaller.
What is the friction force? = f = μN, where μ is the coefficient of friction and N is the normal force.
What is Hooke's law? = F = −kx — a spring pushes back proportionally to how much it is stretched.
What is Newton's law of universal gravitation? = F = G · m₁m₂ / r².
What is centripetal acceleration? = a = v² / r, directed toward the center of the circle.
What is momentum? = p = mv.
What is the law of conservation of momentum? = In a closed system, total momentum before a collision equals total momentum after.
What is impulse? = J = FΔt = Δp — the change in momentum.
What is work in physics? = W = Fd cos θ. Unit: joule (J).
What is kinetic energy? = KE = ½mv².
What is gravitational potential energy? = PE = mgh.
What is the law of conservation of energy? = Energy cannot be created or destroyed, only changed from one form to another.
What is power? = P = W / t. Unit: watt (W).
What is efficiency? = Useful energy out divided by total energy in, times 100%.
What is torque? = τ = rF sin θ — the turning effect of a force.
What is density? = ρ = m / V.
What is pressure? = P = F / A. Unit: pascal (Pa).
What is Archimedes' principle? = The buoyant force equals the weight of the fluid displaced.
What is temperature in Kelvin? = K = °C + 273.15.
What is the ideal gas law? = PV = nRT.
What is the specific heat formula? = Q = mcΔT.
What are the three ways heat moves? = Conduction (touch), convection (moving fluids) and radiation (waves, like sunlight).
What is the wave equation? = v = fλ — speed equals frequency times wavelength.
What is the difference between transverse and longitudinal waves? = Transverse waves vibrate perpendicular to the direction of travel (light); longitudinal waves vibrate along it (sound).
What is the speed of sound in air? = About 343 m/s at 20 °C.
What is the speed of light? = About 3 × 10⁸ m/s in a vacuum.
What is the Doppler effect? = A change in frequency when the source or observer moves: higher pitch when approaching, lower when moving away.
What is Coulomb's law? = F = k · q₁q₂ / r², k ≈ 8.99 × 10⁹ N·m²/C².
What is Ohm's law? = V = IR — voltage equals current times resistance.
What is electric power? = P = IV = I²R = V²/R.
How do resistors add in series? = R = R₁ + R₂ + …
How do resistors add in parallel? = 1/R = 1/R₁ + 1/R₂ + …
What is electromagnetic induction? = A changing magnetic field creates a voltage in a conductor (Faraday's law). This is how generators work.
What is the electromagnetic spectrum in order? = Radio, microwaves, infrared, visible light, ultraviolet, X-rays, gamma rays.
What is Snell's law? = n₁ sin θ₁ = n₂ sin θ₂.
What is the energy of a photon? = E = hf, where h ≈ 6.63 × 10⁻³⁴ J·s.
What is E = mc²? = Einstein's formula: mass and energy are equivalent; a small mass holds a huge amount of energy.
What is half-life? = The time for half of a radioactive sample to decay.
` },
// ===================== 🇷🇺 ХИМИЯ И БИОЛОГИЯ 10–11 =====================
{ id: 'ru_chem', grp: '🇷🇺 Школа · 10–11 класс', icon: '🧪', t: 'Химия', d: 'Атом, таблица Менделеева, реакции, органика', text: `
Что такое химический элемент? = Вид атомов с одинаковым зарядом ядра (одинаковым числом протонов).
Что показывает порядковый номер элемента? = Заряд ядра — число протонов, а у нейтрального атома и число электронов.
Как найти число нейтронов в атоме? = Вычесть порядковый номер из массового числа: N = A − Z.
Что показывает номер периода в таблице Менделеева? = Число электронных слоёв (энергетических уровней) атома.
Что показывает номер группы (для главных подгрупп)? = Число электронов на внешнем слое и обычно высшую валентность.
Как меняются металлические свойства в периоде слева направо? = Ослабевают, а неметаллические усиливаются.
Как меняются металлические свойства в группе сверху вниз? = Усиливаются, потому что растёт радиус атома.
Что такое электроотрицательность? = Способность атома притягивать к себе электроны. Самый электроотрицательный элемент — фтор.
Что такое валентность? = Число химических связей, которые атом образует с другими атомами.
Что такое степень окисления? = Условный заряд атома, если считать все связи ионными. У кислорода обычно −2, у водорода +1.
Что такое ковалентная неполярная связь? = Связь между одинаковыми атомами неметаллов через общие электроны: H₂, O₂, Cl₂.
Что такое ковалентная полярная связь? = Связь между разными неметаллами, общая пара смещена к более электроотрицательному: HCl, H₂O.
Что такое ионная связь? = Связь между ионами металла и неметалла: NaCl.
Что такое металлическая связь? = Связь в металлах за счёт свободных («обобществлённых») электронов.
Что такое моль? = Количество вещества, в котором 6,02 · 10²³ частиц (число Авогадро).
Как найти количество вещества? = n = m / M, где M — молярная масса (г/моль).
Какой объём занимает 1 моль газа при н.у.? = 22,4 литра.
Что такое молярная масса воды? = 18 г/моль (2 · 1 + 16).
Что такое оксиды? = Соединения элемента с кислородом: CO₂, CaO, Fe₂O₃.
Что такое кислоты? = Вещества, которые в растворе отщепляют ионы H⁺: HCl, H₂SO₄, HNO₃.
Что такое основания? = Вещества с гидроксид-ионами OH⁻: NaOH, Ca(OH)₂.
Что такое соли? = Соединения из ионов металла и кислотного остатка: NaCl, CaCO₃, CuSO₄.
Что такое реакция нейтрализации? = Кислота + основание = соль + вода. Например, HCl + NaOH = NaCl + H₂O.
Что такое pH? = Показатель кислотности: pH < 7 — кислая среда, 7 — нейтральная, > 7 — щелочная.
Какой цвет у лакмуса в кислоте и щёлочи? = В кислоте красный, в щёлочи синий.
Какой цвет у фенолфталеина в щёлочи? = Малиновый. В кислоте и нейтральной среде бесцветный.
Какие бывают типы химических реакций? = Соединения, разложения, замещения и обмена.
Что такое окислительно-восстановительная реакция? = Реакция, в которой меняются степени окисления. Окислитель принимает электроны, восстановитель отдаёт.
Что такое катализатор? = Вещество, которое ускоряет реакцию, но само в ней не расходуется.
Что влияет на скорость реакции? = Температура, концентрация, площадь поверхности, катализатор и природа веществ.
Что такое принцип Ле Шателье? = Если на равновесную систему воздействовать, равновесие сместится в сторону, ослабляющую это воздействие.
Что такое электролиты? = Вещества, растворы или расплавы которых проводят ток: кислоты, щёлочи, соли.
Что такое закон сохранения массы? = Масса веществ до реакции равна массе веществ после реакции.
Что такое массовая доля вещества в растворе? = ω = m(вещества) / m(раствора) · 100%.
Что изучает органическая химия? = Соединения углерода (кроме CO, CO₂, карбонатов и некоторых других).
Какая валентность углерода в органических веществах? = Четыре.
Что такое алканы? = Предельные углеводороды с одинарными связями, общая формула CₙH₂ₙ₊₂: метан CH₄, этан C₂H₆.
Что такое алкены? = Углеводороды с одной двойной связью, формула CₙH₂ₙ: этилен C₂H₄.
Что такое алкины? = Углеводороды с тройной связью, формула CₙH₂ₙ₋₂: ацетилен C₂H₂.
Что такое бензол? = Ароматический углеводород C₆H₆ с кольцом из шести атомов углерода.
Что такое спирты? = Органические вещества с группой −OH: метанол CH₃OH, этанол C₂H₅OH.
Что такое карбоновые кислоты? = Вещества с группой −COOH: уксусная кислота CH₃COOH.
Что такое изомеры? = Вещества с одинаковой формулой, но разным строением и свойствами.
Что такое гомологи? = Вещества одного класса, отличающиеся на группу CH₂.
Что такое полимеры? = Огромные молекулы из повторяющихся звеньев: полиэтилен, белки, крахмал.
Что такое реакция горения метана? = CH₄ + 2O₂ = CO₂ + 2H₂O.
` },
{ id: 'ru_bio', grp: '🇷🇺 Школа · 10–11 класс', icon: '🧬', t: 'Биология', d: 'Клетка, генетика, эволюция, экология, человек', text: `
Что такое клетка? = Наименьшая единица строения и жизни всех живых организмов.
Что такое клеточная теория? = Все организмы состоят из клеток; клетки сходны по строению; новая клетка возникает только делением старой.
Чем отличаются прокариоты и эукариоты? = У прокариот (бактерий) нет ядра, у эукариот (растений, животных, грибов) есть ядро.
Что делает ядро клетки? = Хранит наследственную информацию (ДНК) и управляет жизнью клетки.
Что делают митохондрии? = Производят энергию (АТФ) — это «электростанции» клетки.
Что делают хлоропласты? = В них идёт фотосинтез. Они есть у растений.
Что делают рибосомы? = Собирают белки.
Что такое клеточная мембрана? = Оболочка, которая отделяет клетку от среды и пропускает нужные вещества.
Что такое АТФ? = Молекула-«батарейка», в которой клетка запасает энергию.
Что такое фотосинтез? = Образование глюкозы из CO₂ и воды на свету с выделением кислорода: 6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂.
Что такое клеточное дыхание? = Расщепление глюкозы с кислородом для получения энергии (АТФ), выделяются CO₂ и вода.
Из чего состоят белки? = Из аминокислот. В белках человека 20 видов аминокислот.
Что такое ферменты? = Белки-катализаторы, которые ускоряют реакции в организме.
Что такое ДНК? = Молекула-двойная спираль, хранящая наследственную информацию. Состоит из нуклеотидов A, T, G, C.
Какое правило комплементарности в ДНК? = A соединяется с T, G соединяется с C.
Чем РНК отличается от ДНК? = РНК обычно одноцепочечная, в ней сахар рибоза и вместо T — урацил U.
Что такое ген? = Участок ДНК, в котором записана информация об одном белке или признаке.
Что такое генетический код? = Способ записи белка в ДНК: три нуклеотида (триплет, кодон) кодируют одну аминокислоту.
Что такое транскрипция? = Переписывание информации с ДНК на иРНК.
Что такое трансляция? = Сборка белка на рибосоме по информации иРНК.
Что такое митоз? = Деление клетки, при котором получаются две одинаковые клетки с тем же набором хромосом.
Что такое мейоз? = Деление, при котором образуются половые клетки с половинным набором хромосом.
Сколько хромосом у человека? = 46 (23 пары) в обычных клетках и 23 в половых клетках.
Что такое генотип и фенотип? = Генотип — набор генов, фенотип — внешние признаки организма.
Что такое доминантный и рецессивный признак? = Доминантный проявляется всегда (A), рецессивный — только если оба гена рецессивные (aa).
Что такое гомозигота и гетерозигота? = Гомозигота — одинаковые гены (AA или aa), гетерозигота — разные (Aa).
Первый закон Менделя? = Закон единообразия: при скрещивании двух чистых линий (AA × aa) все потомки одинаковые (Aa).
Второй закон Менделя? = Закон расщепления: при скрещивании гибридов Aa × Aa потомство делится по фенотипу 3 : 1, по генотипу 1 : 2 : 1.
Что такое мутация? = Случайное изменение в ДНК, которое может передаваться по наследству.
Как определяется пол у человека? = XX — женский, XY — мужской. Пол ребёнка зависит от хромосомы отца.
Кто создал теорию эволюции путём естественного отбора? = Чарльз Дарвин.
Что такое естественный отбор? = Выживание и размножение организмов, лучше приспособленных к среде.
Что такое вид? = Группа особей, похожих по строению, которые скрещиваются и дают плодовитое потомство.
Что такое экосистема? = Сообщество живых организмов вместе с неживой средой, в которой они живут.
Что такое цепь питания? = Последовательность «кто кого ест»: растения → травоядные → хищники.
Кто такие продуценты, консументы и редуценты? = Продуценты создают органику (растения), консументы её едят (животные), редуценты разлагают остатки (бактерии, грибы).
Что такое правило 10 процентов? = На следующий уровень цепи питания переходит примерно 10% энергии.
Что такое биосфера? = Оболочка Земли, населённая живыми организмами.
Что такое иммунитет? = Способность организма защищаться от инфекций и чужеродных веществ.
Чем вакцина отличается от лечебной сыворотки? = Вакцина учит организм делать свои антитела (активный иммунитет), сыворотка даёт готовые антитела.
Чем вирусы отличаются от бактерий? = Вирусы не имеют клеточного строения и размножаются только внутри клеток. Антибиотики на вирусы не действуют.
Какие группы крови бывают у человека? = Четыре группы системы AB0: I (0), II (A), III (B), IV (AB), и резус-фактор + или −.
Что делают эритроциты? = Переносят кислород с помощью гемоглобина.
Что делают лейкоциты? = Защищают организм от микробов.
Что делают тромбоциты? = Участвуют в свёртывании крови.
Что делает инсулин? = Гормон поджелудочной железы, снижает уровень сахара в крови.
` },
// ===================== 🇺🇸 HIGH SCHOOL CHEMISTRY & BIOLOGY =====================
{ id: 'us_chem', grp: '🇺🇸 High School · 9–12', lang: 'en', icon: '🧪', t: 'Chemistry', d: 'Atoms, periodic table, bonds, reactions, moles', text: `
What are the three subatomic particles? = Protons (+), neutrons (no charge) and electrons (−).
What does the atomic number tell you? = The number of protons in the nucleus.
What is the mass number? = Protons plus neutrons.
What is an isotope? = Atoms of the same element with different numbers of neutrons.
What is an ion? = An atom with a charge because it gained or lost electrons. Cation is positive, anion is negative.
What are valence electrons? = Electrons in the outer shell. They decide how an atom bonds.
What is the octet rule? = Atoms tend to gain, lose or share electrons to have 8 electrons in their outer shell.
How is the periodic table organized? = By increasing atomic number. Rows are periods, columns are groups with similar properties.
What are the noble gases? = Group 18 (He, Ne, Ar…). They have full outer shells and are very unreactive.
What are the alkali metals? = Group 1 (Li, Na, K…). Very reactive metals with one valence electron.
What are the halogens? = Group 17 (F, Cl, Br, I). Very reactive nonmetals with seven valence electrons.
What is electronegativity? = How strongly an atom pulls shared electrons. Fluorine is the most electronegative.
What is an ionic bond? = A bond formed when electrons are transferred from a metal to a nonmetal, like NaCl.
What is a covalent bond? = A bond where nonmetal atoms share electrons, like H₂O.
What is a polar covalent bond? = A covalent bond where electrons are shared unequally.
What is a mole? = 6.022 × 10²³ particles (Avogadro's number).
How do you find moles from mass? = moles = mass / molar mass.
What is molar mass? = The mass of one mole of a substance in grams per mole. Water is about 18 g/mol.
What is the molar volume of a gas at STP? = About 22.4 L per mole.
What is the law of conservation of mass? = Mass is not created or destroyed in a chemical reaction, so equations must be balanced.
What are the main types of chemical reactions? = Synthesis, decomposition, single replacement, double replacement and combustion.
What are the products of complete combustion of a hydrocarbon? = Carbon dioxide and water.
What is a catalyst? = A substance that speeds up a reaction without being used up.
What affects reaction rate? = Temperature, concentration, surface area, catalysts and the nature of the reactants.
What is an exothermic reaction? = A reaction that releases heat.
What is an endothermic reaction? = A reaction that absorbs heat.
What is an acid? = A substance that donates H⁺ ions (or makes H₃O⁺ in water). pH below 7.
What is a base? = A substance that accepts H⁺ or makes OH⁻ in water. pH above 7.
What is the pH scale? = A scale from 0 to 14: below 7 is acidic, 7 is neutral, above 7 is basic.
What is neutralization? = Acid + base → salt + water.
What is molarity? = Moles of solute per liter of solution (mol/L, M).
What is oxidation and reduction? = Oxidation is losing electrons, reduction is gaining electrons ("OIL RIG").
What are the gas laws? = Boyle: P₁V₁ = P₂V₂; Charles: V₁/T₁ = V₂/T₂; ideal gas law: PV = nRT (T in kelvin).
What is the difference between a physical and a chemical change? = A physical change keeps the substance the same (melting); a chemical change makes new substances (burning).
What is a limiting reactant? = The reactant that runs out first and limits how much product forms.
What is percent yield? = Actual yield / theoretical yield × 100%.
What is organic chemistry? = The chemistry of carbon compounds.
What is a hydrocarbon? = A compound made only of hydrogen and carbon, like methane CH₄.
` },
{ id: 'us_bio', grp: '🇺🇸 High School · 9–12', lang: 'en', icon: '🧬', t: 'Biology', d: 'Cells, DNA, genetics, evolution, ecology, body', text: `
What are the characteristics of life? = Made of cells, use energy, grow, reproduce, respond to the environment, keep homeostasis and evolve.
What is cell theory? = All living things are made of cells, the cell is the basic unit of life, and cells come from existing cells.
What is the difference between prokaryotes and eukaryotes? = Prokaryotes (bacteria) have no nucleus; eukaryotes (plants, animals, fungi) have a nucleus and organelles.
What does the nucleus do? = It holds DNA and controls the cell.
What is the mitochondria? = The powerhouse of the cell — it makes ATP through cellular respiration.
What do chloroplasts do? = They carry out photosynthesis in plant cells.
What do ribosomes do? = They make proteins.
What does the cell membrane do? = It controls what enters and leaves the cell (selectively permeable).
What is the difference between plant and animal cells? = Plant cells have a cell wall, chloroplasts and a large central vacuole.
What is diffusion? = Movement of particles from high concentration to low concentration.
What is osmosis? = Diffusion of water across a membrane.
What is active transport? = Moving substances against the concentration gradient, using energy (ATP).
What is the equation for photosynthesis? = 6CO₂ + 6H₂O + light → C₆H₁₂O₆ + 6O₂.
What is the equation for cellular respiration? = C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + energy (ATP).
What is ATP? = The energy molecule cells use to power their work.
What are enzymes? = Proteins that speed up chemical reactions in living things.
What are the four main macromolecules? = Carbohydrates, lipids, proteins and nucleic acids.
What is DNA? = A double helix molecule that stores genetic information, made of nucleotides A, T, G and C.
What are the base-pairing rules in DNA? = A pairs with T, and G pairs with C.
How is RNA different from DNA? = RNA is single-stranded, has the sugar ribose and uses uracil (U) instead of thymine (T).
What is transcription? = Copying DNA into messenger RNA (mRNA) in the nucleus.
What is translation? = Building a protein from mRNA at the ribosome.
What is a codon? = A group of three nucleotides in mRNA that codes for one amino acid.
What is mitosis? = Cell division that makes two identical cells with the same number of chromosomes.
What is meiosis? = Cell division that makes gametes (sex cells) with half the chromosomes.
How many chromosomes do humans have? = 46 chromosomes (23 pairs) in body cells.
What is a gene? = A section of DNA that codes for a protein or trait.
What is the difference between genotype and phenotype? = Genotype is the genes (like Aa); phenotype is the visible trait.
What is a dominant allele? = An allele that shows its trait even with one copy (A).
What is a recessive allele? = An allele that shows only with two copies (aa).
What is a Punnett square? = A grid used to predict the offspring of a genetic cross.
What is the ratio from a cross Aa × Aa? = 3 : 1 by phenotype and 1 : 2 : 1 by genotype.
What is a mutation? = A change in the DNA sequence.
What is natural selection? = Organisms better adapted to their environment survive and reproduce more, so their traits become common.
Who proposed the theory of evolution by natural selection? = Charles Darwin.
What is an ecosystem? = All the living things in an area together with their nonliving environment.
What are producers, consumers and decomposers? = Producers make food (plants), consumers eat other organisms (animals), decomposers break down dead matter (bacteria, fungi).
What is the 10 percent rule? = Only about 10% of energy passes to the next level of a food chain.
What is homeostasis? = Keeping a stable internal environment, like body temperature.
What is the difference between viruses and bacteria? = Bacteria are living cells; viruses are not cells and can only reproduce inside host cells. Antibiotics do not work on viruses.
What do red blood cells do? = They carry oxygen using hemoglobin.
What do white blood cells do? = They fight infections.
What does a vaccine do? = It trains the immune system to recognize a germ without causing the disease.
What does insulin do? = It lowers blood sugar by helping cells take in glucose.
` },
];
