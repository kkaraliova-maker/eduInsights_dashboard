import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Filter } from "lucide-react";

const filterGroups = [
  {
    label: "Academic Year",
    id: "academic-year",
    placeholder: "Select year",
    options: ["2023-2024", "2022-2023", "2021-2022"],
  },
  {
    label: "School",
    id: "school",
    placeholder: "Select school",
    options: ["Northwood High", "South Elementary", "Westgate Academy"],
  },
  {
    label: "Subject Taught",
    id: "subject",
    placeholder: "Select subject",
    options: ["Mathematics", "Science", "English", "History", "Arts"],
  },
  {
    label: "Certification Type",
    id: "certification",
    placeholder: "Select type",
    options: ["Professional", "Temporary", "Initial"],
  },
  {
    label: "Program",
    id: "program",
    placeholder: "Select program",
    options: ["General Education", "Special Education", "ESL"],
  },
  {
    label: "Teaching Tenure",
    id: "tenure",
    placeholder: "Select tenure",
    options: ["0-3 years", "4-10 years", "11+ years"],
  },
  {
    label: "Grade Range Taught",
    id: "grade-range",
    placeholder: "Select grade",
    options: ["K-5", "6-8", "9-12"],
  },
  {
    label: "Educator Demographics",
    id: "demographics",
    placeholder: "Select demographic",
    options: ["Gender", "Ethnicity", "Age Group"],
  },
];

export default function Filters() {
  return (
    <div className="flex h-full max-h-screen flex-col">
      <div className="flex h-16 items-center border-b px-4 lg:px-6">
        <div className="flex items-center gap-2 font-semibold">
          <Filter className="h-5 w-5 text-primary" />
          <span>Filters</span>
        </div>
      </div>
      <ScrollArea className="flex-1">
        <div className="space-y-6 p-4 lg:p-6">
          {filterGroups.map((group) => (
            <div key={group.id} className="grid w-full items-center gap-1.5">
              <Label htmlFor={group.id}>{group.label}</Label>
              <Select>
                <SelectTrigger id={group.id}>
                  <SelectValue placeholder={group.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {group.options.map((option) => (
                    <SelectItem key={option} value={option.toLowerCase().replace(" ", "-")}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
      </ScrollArea>
      <div className="mt-auto border-t p-4">
        <Button className="w-full">Apply Filters</Button>
      </div>
    </div>
  );
}
