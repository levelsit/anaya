"use client";

import { Card, CardContent } from "@/components/ui/card";

export default function ContentCard({ content }: { content: React.ReactNode }) {
  return (
    <div className="group relative rounded-xl transition-transform duration-300 hover:scale-105 h-full flex">
      <Card className="relative bg-card z-10 w-full flex flex-col">
        <CardContent className="flex-1 text-brand-lighter-purple group-hover:text-brand-dark-purple">
          {content}
        </CardContent>
      </Card>
    </div>
  );
}