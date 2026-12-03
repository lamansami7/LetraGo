import LessonPlayer from '@/components/LessonPlayer';
import AppShell from '@/components/AppShell';
import type { Metadata } from 'next';
import { getLesson } from '@/data/courses';

export function generateMetadata({ params }: { params: { lessonId: string } }): Metadata {
  const entry = getLesson(params.lessonId);
  return { title: entry ? entry.lesson.title : 'Lesson' };
}

export default function LessonPage({ params }: { params: { lessonId: string } }) {
  return (
    <AppShell>
      <LessonPlayer lessonId={params.lessonId} />
    </AppShell>
  );
}
