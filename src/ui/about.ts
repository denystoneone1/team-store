import "./about.css";
import { CATEGORIES, type Category } from "../types";

const CATEGORY_LABELS: Record<Category, string> = {
  fantasy: "фэнтези",
  science_fiction: "научная фантастика",
  history: "история",
  children: "детская литература",
};

const TEAM_MEMBERS = [
  {
    name: "Александр",
    github: "denystoneone1",
    role: "Вклад: ",
  },
  {
    name: "Ольга",
    github: "olgavd",
    role: "Вклад: ",
  },
];

export function createAboutPage(): HTMLElement {
  const section = document.createElement("section");
  section.className = "about";

  const title = document.createElement("h1");
  title.className = "about__title";
  title.textContent = "О книжном магазине";

  const genresList = CATEGORIES.map((cat) => CATEGORY_LABELS[cat]).join(", ");

  const description = document.createElement("p");
  description.className = "about__description";
  description.textContent = `Онлайн-магазин книг с каталогом по жанрам (${genresList}) и корзиной для оформления заказов.`;

  const teamTitle = document.createElement("h2");
  teamTitle.className = "about__subtitle";
  teamTitle.textContent = "Команда разработки";

  const teamList = document.createElement("ul");
  teamList.className = "about__team";

  TEAM_MEMBERS.forEach((member) => {
    const item = document.createElement("li");
    item.className = "about__member";

    const link = document.createElement("a");
    link.className = "about__link";
    link.href = `https://github.com/` + `${member.github}`;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = `${member.name} (@${member.github})`;

    const role = document.createElement("p");
    role.className = "about__role";
    role.textContent = member.role;

    item.append(link, role);
    teamList.append(item);
  });

  const sourceTitle = document.createElement("h2");
  sourceTitle.className = "about__subtitle";
  sourceTitle.textContent = "Источник данных";

  const sourceText = document.createElement("p");
  sourceText.className = "about__source";
  sourceText.append(
    "Каталог книг и обложки загружаются с помощью открытого API библиотеки ",
  );

  const openLibraryLink = document.createElement("a");
  openLibraryLink.className = "about__link";
  openLibraryLink.href = "https://openlibrary.org";
  openLibraryLink.target = "_blank";
  openLibraryLink.rel = "noopener noreferrer";
  openLibraryLink.textContent = "Open Library";

  sourceText.append(openLibraryLink, ".");

  section.append(
    title,
    description,
    teamTitle,
    teamList,
    sourceTitle,
    sourceText,
  );

  return section;
}
