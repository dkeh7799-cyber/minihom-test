
export enum TabType {
  HOME = 'home',
  PROFILE = 'profile',
  PHOTO = 'photo',
  DIARY = 'diary',
  GUESTBOOK = 'guestbook'
}

export interface PhotoEntry {
  id: string;
  url: string;
  caption: string;
  date: string;
  aiCaption?: string;
}

export interface DiaryEntry {
  id: string;
  title: string;
  content: string;
  date: string;
  mood: string;
}

export interface GuestbookEntry {
  id: string;
  author: string;
  content: string;
  date: string;
  avatar: string;
}

export interface ProfileData {
  name: string;
  todayCount: number;
  totalCount: number;
  status: string;
  feeling: string;
  avatarUrl: string;
}
