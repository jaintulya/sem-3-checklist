import type { SubjectData, SubjectId, SubjectMeta } from '../types/exam';
import { aptitudeData } from './aptitude';
import { dbmsData } from './dbms';
import { dldData } from './dld';
import { dsaData } from './dsa';
import { nextjsData } from './nextjs';
import { reactNativeData } from './reactNative';

export const SUBJECTS: SubjectMeta[] = [
  {
    id: 'dld',
    shortName: 'DLD',
    name: 'Digital Logic & Design',
    paperCode: 'BECE0301',
    examDate: '2026-12-29',
    examDateDisplay: '29 Dec 2026',
    examTime: '1:30 PM – 4:00 PM',
    accentColor: 'indigo',
    description: 'Number systems, Boolean algebra, K-maps, MUX/DEMUX, Flip-flops, Counters & FSMs.',
  },
  {
    id: 'dbms',
    shortName: 'DBMS',
    name: 'Database Management Systems',
    paperCode: 'BECE0302',
    examDate: '2026-12-30',
    examDateDisplay: '30 Dec 2026',
    examTime: '1:30 PM – 4:00 PM',
    accentColor: 'emerald',
    description: 'ER model, SQL joins & subqueries, Normalization, ACID, Indexing, PostgreSQL & Microservices.',
  },
  {
    id: 'nextjs',
    shortName: 'Next.js',
    name: 'Full Stack Dev (Next.js 16)',
    paperCode: 'BECE0303',
    examDate: '2026-12-31',
    examDateDisplay: '31 Dec 2026',
    examTime: '1:30 PM – 4:00 PM',
    accentColor: 'sky',
    description: 'App Router, Server/Client Components, Rendering, Caching, Zod, Server Actions, Auth & proxy.ts.',
  },
  {
    id: 'dsa',
    shortName: 'DSA',
    name: 'Data Structures & Algorithms',
    paperCode: 'BECE0304',
    examDate: '2027-01-01',
    examDateDisplay: '01 Jan 2027',
    examTime: '1:30 PM – 4:00 PM',
    accentColor: 'amber',
    description: 'Arrays, Linked Lists, Stacks, Queues, Trees, BST, Graphs, Hashing, Files & Sorting.',
  },
  {
    id: 'aptitude',
    shortName: 'Aptitude',
    name: 'Quantitative Aptitude & Reasoning',
    paperCode: 'BECE0305',
    examDate: '2027-01-04',
    examDateDisplay: '04 Jan 2027',
    examTime: '1:30 PM – 3:00 PM',
    accentColor: 'rose',
    description: 'Quantitative math, Logical reasoning, Syllogisms, Directions & Data Interpretation charts.',
  },
  {
    id: 'react-native',
    shortName: 'React Native',
    name: 'Mobile App Dev (React Native)',
    paperCode: 'BECE0306',
    examDate: '2027-01-05',
    examDateDisplay: '05 Jan 2027',
    examTime: '1:30 PM – 4:00 PM',
    accentColor: 'violet',
    description: 'Core components, FlatList, Expo Router, Camera, Location, Contacts, FileSystem & Notifications.',
  },
];

export const SUBJECT_DATA: Record<SubjectId, SubjectData> = {
  dld: dldData,
  dbms: dbmsData,
  nextjs: nextjsData,
  dsa: dsaData,
  aptitude: aptitudeData,
  'react-native': reactNativeData,
};
