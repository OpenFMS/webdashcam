import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { CONTENT } from "@/lib/content";
import { Check, X } from "lucide-react";

export default function Compare() {
  return (
    <section id="compare" className="py-24 bg-secondary/10">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-5xl font-bold mb-4">
            {CONTENT.compare.title}
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto">
            See how WebDashcam stacks up against traditional desktop viewers.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="bg-card rounded-xl border border-border overflow-hidden shadow-2xl">
            <Table>
              <TableHeader>
                <TableRow className="bg-secondary/50 hover:bg-secondary/50">
                  {CONTENT.compare.columns.map((col, i) => (
                    <TableHead
                      key={col}
                      className={
                        i === 0
                          ? "w-[30%] text-left pl-6"
                          : i === 1
                          ? "text-primary font-bold text-lg text-center"
                          : "text-muted-foreground text-center"
                      }
                    >
                      {col}
                    </TableHead>
                  ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {CONTENT.compare.rows.map((row) => (
                  <TableRow key={row.feature} className="hover:bg-secondary/20 transition-colors">
                    <TableCell className="font-medium pl-6 py-4">{row.feature}</TableCell>
                    {row.values.map((val, i) => (
                      <TableCell
                        key={i}
                        className={cn(
                          "text-center py-4",
                          i === 0 ? "bg-primary/5 font-bold text-primary" : ""
                        )}
                      >
                        {val === true ? (
                          <div className="flex justify-center">
                            <Check className="text-green-500" size={24} strokeWidth={3} />
                          </div>
                        ) : val === false ? (
                          <div className="flex justify-center">
                            <X className="text-red-500/50" size={24} />
                          </div>
                        ) : (
                          <span className={i === 0 ? "text-primary" : ""}>{val}</span>
                        )}
                      </TableCell>
                    ))}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
          
          <div className="mt-8 text-center text-sm text-muted-foreground">
            * Comparison based on standard versions of competitor software as of Q4 2025.
          </div>
        </div>
      </div>
    </section>
  );
}

// Helper needed because I used 'cn' but forgot to import it in the code above?
// Ah, I need to check imports. I'll add the import for cn.
import { cn } from "@/lib/utils";
