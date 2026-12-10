export interface DiaryIncludeItem {
  id: string;
  label: string;
  icon: string;
}

export interface DiariesIncludeData {
  title: string;
  items: DiaryIncludeItem[];
}

export const diariesIncludeData: DiariesIncludeData = {
  title: "Our Diaries Include",
  items: [
    {
      id: "year-planners",
      label: "Year Planners",
      icon: "/images/quality-diaries/calendar.gif",
    },
    {
      id: "general-info",
      label: "General information pages",
      icon: "/images/quality-diaries/info.gif",
    },
    {
      id: "directory-notes",
      label: "Directory and notes section",
      icon: "/images/quality-diaries/pen.gif",
    },
    {
      id: "ribbon-markers",
      label: "Ribbon markers",
      icon: "/images/quality-diaries/books.gif",
    },
    {
      id: "high-quality-paper",
      label: "High quality paper",
      icon: "/images/quality-diaries/recycling.gif",
    },
    {
      id: "full-colour-maps",
      label: "Full colour maps",
      icon: "/images/quality-diaries/around-the-world.gif",
    },
  ],
};

export default diariesIncludeData;
