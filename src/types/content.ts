
import { IconType } from "react-icons/lib";

export type NavItem = {
  label: string;
  href: string;
  icon:IconType;
  children?: NavItem[];
};

export type Service = {
  slug: string;
  title: string;
  vid:string;
  shortDescription: string;
  description: string;
  features: string[];
  tech:{
    icon:string;
    name:string;
  }[];
  question:{
    ques:string;
    ans:string;
  }[];
  steps:{
    number:string;
    title:string
    description:string;
  }[];
};
export type item={
    img: string;
    des: string;
};
export type Product = {
  id:number;
  slug:string;
  title:string;
  description:string;
  features:string [];
  img:string;
  parts:{
    icon:string;
    title:string;
    description:string;
  }[];
  question:{
      ques:string;
      ans:string;
    }[];  
};
export type Testimonial = {
  id: string;
  quote: string;
  author: string;
  role: string;
  company: string;
};

export type EngagementModel = {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  includes: string[];
  bestSuitedFor: string[];
  icon:string;
  shortdes:string;
};
export type processSteps={
  step: number;
  title:string;
  icon:string;
  points:string[];
};
export type Features={
  icon: string;
  title:string;
};
export type BusinessSegment = {
  title: string;
  description: string;
};
 export type Customerneeds = {
  icon:string;
  title: string;
  description: string;
};
export type TechCategory = {
  id: string;
  label: string;
};

export type TechItem = {
  name: string;
  category: string;
  icon:string;
};

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
};
export type Gallery={
num: string;
    title:string;
    description:string;
    image: string;
};
export type engagementFaqs={
  ques:string;
  ans:string;
};
export type aboutFaqs={
  ques:string;
  ans:string;
};
export type aboutitem={
   title:string;
     des:string;
     pic:string;
};
export type aboutvision={
   title:string;
     des:string;
     pic:string;
};
export type Privacy={
  title:string;
  description:string;
}
export type Condition={
  title:string;
  description:string;
}