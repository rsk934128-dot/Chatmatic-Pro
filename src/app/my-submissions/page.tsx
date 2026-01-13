
'use client';

import { useUser, useFirestore, useCollection, useMemoFirebase } from '@/firebase';
import { collection, query, where, orderBy, Timestamp } from 'firebase/firestore';
import { Header } from '@/components/landing/header';
import { Footer } from '@/components/landing/footer';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Loader2, Inbox } from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';
import { bn } from 'date-fns/locale';

interface Submission {
  id: string;
  name: string;
  email: string;
  message: string;
  submittedAt: Timestamp;
}

export default function MySubmissionsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const submissionsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, 'contact_form_submissions'),
      where('userId', '==', user.uid),
      orderBy('submittedAt', 'desc')
    );
  }, [firestore, user]);

  const { data: submissions, isLoading: isSubmissionsLoading, error } = useCollection<Submission>(submissionsQuery);
  
  const isLoading = isUserLoading || isSubmissionsLoading;

  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-1 py-12 sm:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <Card className="max-w-4xl mx-auto">
            <CardHeader>
              <CardTitle className="text-2xl md:text-3xl font-bold font-headline">আমার জমাসমূহ</CardTitle>
              <CardDescription>এখানে আপনি আপনার জমা দেওয়া সমস্ত বার্তা দেখতে পারবেন।</CardDescription>
            </CardHeader>
            <CardContent>
              {isLoading && (
                <div className="flex justify-center items-center h-64">
                  <Loader2 className="h-8 w-8 animate-spin text-primary" />
                </div>
              )}

              {!isLoading && !user && (
                 <div className="flex flex-col items-center justify-center h-64 text-center">
                    <p className="text-lg font-medium text-foreground/80">এই পেজটি দেখতে অনুগ্রহ করে সাইন ইন করুন।</p>
                </div>
              )}

              {!isLoading && user && error && (
                <div className="flex flex-col items-center justify-center h-64 text-center text-destructive">
                    <p className="text-lg font-medium">একটি ত্রুটি ঘটেছে।</p>
                    <p className="text-sm">{error.message}</p>
                </div>
              )}

              {!isLoading && user && !error && submissions && submissions.length > 0 && (
                <div className="border rounded-lg overflow-hidden">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>বার্তা</TableHead>
                        <TableHead className="w-48 text-right">জমা হয়েছে</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {submissions.map((submission) => (
                        <TableRow key={submission.id}>
                          <TableCell>
                            <p className="font-medium">{submission.message}</p>
                            <p className="text-sm text-muted-foreground">{submission.email}</p>
                          </TableCell>
                          <TableCell className="text-right">
                             {submission.submittedAt ? (
                                <Badge variant="outline">
                                {formatDistanceToNow(submission.submittedAt.toDate(), { addSuffix: true, locale: bn })}
                                </Badge>
                             ) : (
                                "N/A"
                             )}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              )}

              {!isLoading && user && !error && (!submissions || submissions.length === 0) && (
                <div className="flex flex-col items-center justify-center h-64 text-center border-2 border-dashed rounded-lg">
                    <Inbox className="w-16 h-16 text-muted-foreground/50" />
                    <p className="mt-4 text-lg font-medium text-foreground/80">এখনও কোনো বার্তা জমা দেননি।</p>
                    <p className="text-sm text-muted-foreground">আপনার জমা দেওয়া বার্তাগুলো এখানে দেখানো হবে।</p>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </main>
      <Footer />
    </div>
  );
}
