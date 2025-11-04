
'use client';
import { useState } from 'react';
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Card, CardContent } from "@/components/ui/card";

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

export default function Filters({ onApplyFilters }: { onApplyFilters: (filters: any) => void }) {
  const [selectedFilters, setSelectedFilters] = useState<Record<string, string>>({ 'academic-year': '2023-2024' });

  const handleSelectChange = (id: string, value: string) => {
    setSelectedFilters(prev => ({ ...prev, [id]: value }));
  };

  const handleApply = () => {
    onApplyFilters(selectedFilters);
  };

  return (
    <Card>
      <CardContent className="p-4">
        <div className="grid grid-cols-1 md:grid-cols-4 lg:grid-cols-8 gap-4 items-center">
          {filterGroups.map((group) => (
            <div key={group.id} className="grid w-full items-center gap-1.5">
              <Label htmlFor={group.id} className="text-xs">{group.label}</Label>
              <Select onValueChange={(value) => handleSelectChange(group.id, value)} defaultValue={group.id === 'academic-year' ? '2023-2024' : undefined}>
                <SelectTrigger id={group.id}>
                  <SelectValue placeholder={group.placeholder} />
                </SelectTrigger>
                <SelectContent>
                  {group.options.map((option) => (
                    <SelectItem key={option} value={option.toLowerCase().replace(/[\s/]/g, "-")}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          ))}
        </div>
        <div className="flex justify-end mt-4">
          <Button onClick={handleApply}>Apply Filters</Button>
        </div>
      </CardContent>
    </Card>
  );
}
