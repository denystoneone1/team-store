# Сдача: denystoneone1

- Кандидат: Александр, [denystoneone1](https://github.com/denystoneone1)
- Напарница: Ольга, [olgavd](https://github.com/olgavd)

## Приложение

Книжный онлайн-магазин. Стартовая страница "О нас" рассказывает о проекте и команде. В каталоге книги из Open Library с поиском, фильтром по жанру и цене и сортировкой. Книгу можно открыть на отдельной странице и положить в корзину. Корзина считает итог, принимает промокод `SALE10` и сохраняется между визитами.

## Мои задачи

- настройка проекта (Vite, TypeScript, Vitest, Prettier) и деплой на GitHub Pages;
- загрузка книг из Open Library;
- расчет цен;
- корзина, итог с промокодом и сохранение в `localStorage`;
- состояния загрузки и ошибки: при сбое API каталог берется из запасного файла;
- README и ревью PR напарницы.

## Ссылки

- Интервью (я кандидат): https://drive.google.com/file/d/1S_MKk6PUTf7lCGrMhIHQNe1BMxofBk7L/view?usp=sharing
- Деплой: https://denystoneone1.github.io/team-store/
- Репозиторий: https://github.com/denystoneone1/team-store
- Доска задач: https://github.com/users/denystoneone1/projects/1

## Тесты из live coding

На интервью я дописывал тесты для `calculateTotal` в `src/logic/total.test.ts`. После записи заметил ошибку: в тесте `applies SALE10 to a mixed cart` функция с проверкой оказалась вне вызова `it`, поэтому Vitest не запускал ее и помечал тест как todo. В этом PR тест исправлен, все тесты проходят. Не судите строго.
