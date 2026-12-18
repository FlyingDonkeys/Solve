import { Badge } from "@/components/ui/badge"
import { CircleCheck, X } from "lucide-react";

interface QuestionSolvedCardProps {
    attemptDate: string;
    isSolved: boolean;
}

const STATUS_COLORS = {
    solved: "text-green-600",
    unsolved: "text-red-600"
}

export function QuestionSolvedCard({
    attemptDate,
    isSolved
}: QuestionSolvedCardProps) {
    return (
        isSolved ? 
        <div className="flex flex-col gap-1">
            <div className={`flex flex-row gap-2 items-center ${STATUS_COLORS.solved}`}>
                <CircleCheck className={`size-5`}/>
                <p className="text-md font-bold">
                    Solved
                </p>
            </div>
            <p className="text-sm text-muted-foreground">{attemptDate}</p>
        </div> :
        <div className={`flex flex-row gap-2 items-center ${STATUS_COLORS.unsolved}`}>
            <X className={`size-5`}/>
            <p className="text-md">
                Unsolved
            </p>
        </div>
    )
}