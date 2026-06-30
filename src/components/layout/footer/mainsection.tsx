import {Section,Container} from "@/components/ui";
import { IconType } from "react-icons";
type MainSectionProps={
title:string;
description:string
icon:IconType
}
export function MainSection({ title,description,icon: Icon,
}: MainSectionProps) {
  return (
      <Section className="bg-dark h-70">
       <Container>
            <div>
          <div className="flex gap-3 mt-7">
      <Icon className="h-10 w-10 text-white/70" />
         <h1 className="text-3xl font-bold tracking-tight text-white">
               {title}
                    </h1>
                   </div>

  
          <p className="mt-4 text-lg text-white">
            {description}
          </p>
          </div>  
        </Container>
        </Section>
  );
}