import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { repertorySearchResults } from '@/lib/data';
import { Badge } from '@/components/ui/badge';
import { Search } from 'lucide-react';

export default function RepertorySearchPage() {
  return (
    <div>
      <div className="mb-6">
        <h1 className="font-headline text-3xl font-bold tracking-tight">
          Repertory Search
        </h1>
        <p className="text-muted-foreground">
          Find rubrics and remedies across a wide range of repertories.
        </p>
      </div>

      <div className="mb-6 relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input
          placeholder="Enter symptoms or rubrics (e.g., 'head pain throbbing')"
          className="pl-10"
        />
      </div>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[50%]">Rubric</TableHead>
                <TableHead>Remedies</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {repertorySearchResults.map((result) => (
                <TableRow key={result.rubric}>
                  <TableCell className="font-medium">{result.rubric}</TableCell>
                  <TableCell>
                    <div className="flex flex-wrap gap-2">
                      {result.remedies.map((remedy) => (
                        <Badge key={remedy} variant="secondary">
                          {remedy}
                        </Badge>
                      ))}
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
