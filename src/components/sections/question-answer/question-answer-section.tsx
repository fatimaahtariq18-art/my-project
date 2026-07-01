import { Section,Heading } from "@/components/ui";
type QA = {
  ques: string;
  ans: string;
};
type QuestionAnswerSectionProps = {
  questions: QA[];

};

export function QuestionAnswerSection({questions}:  QuestionAnswerSectionProps){
    const mid = Math.ceil(questions.length / 2);
const left = questions.slice(0, mid);
const right = questions.slice(mid);
    return(
        <Section>
 <Heading
          eyebrow="Got Questions?"
          title="Simple, Honest Answers"
          align="center"
          className="mb-12"
        />
      <div className=" max-w-7xl sm:px-0">
    <div className="grid md:gap-10 md:grid-cols-2">
      <div className="space-y-4">
        {left.map((q) => (
        <details
  key={q.ques}
  className="group p-7 border-b border-dark-border/20 hover:bg-muted/20 hover:shadow-lg"
>
  <summary className="flex cursor-pointer items-center gap-3 font-semibold text-foreground">

    <span className="relative flex h-6 w-6 items-center justify-center text-xl font-bold bg-dark/10 rounded-full">
      <span className="group-open:hidden text-foreground">+</span>
      <span className="hidden group-open:inline text-foreground">−</span>
    </span>
    <span>{q.ques}</span>

  </summary>

  <p className="mt-4 text-sm leading-7 text-foreground">
    {q.ans}
  </p>
</details>
        ))}
      </div>
      <div className="space-y-4 lg:gap-15">
        {right.map((q) => (
          <details
  key={q.ques}
  className="group p-7 border-b border-dark-border/20 hover:bg-muted/20 hover:shadow-lg"
>
  <summary className="flex cursor-pointer items-center gap-3 font-semibold text-foreground">

    <span className="relative flex h-6 w-6 items-center justify-center text-xl font-bold bg-dark/10 rounded-full">
      <span className="group-open:hidden text-foreground">+</span>
      <span className="hidden group-open:inline text-foreground">−</span>
    </span>
    <span>{q.ques}</span>

  </summary>

  <p className="mt-4 text-sm leading-7 text-foreground">
    {q.ans}
  </p>
</details>
        ))}
      </div>
    </div>
  </div>
 </Section>
    )
}