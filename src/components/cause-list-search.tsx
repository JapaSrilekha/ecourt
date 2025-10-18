
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { Calendar as CalendarIcon, Download } from "lucide-react"
import { format } from "date-fns"
import { cn } from "@/lib/utils"
import { getStates, getDistricts, getCourtComplexes, getCourts } from '@/app/actions/cause-list-actions';
import { useToast } from '@/hooks/use-toast';

type SelectItem = {
  id: string;
  name: string;
};

export default function CauseListSearch() {
  const { toast } = useToast();
  const [states, setStates] = useState<SelectItem[]>([]);
  const [districts, setDistricts] = useState<SelectItem[]>([]);
  const [complexes, setComplexes] = useState<SelectItem[]>([]);
  const [courts, setCourts] = useState<SelectItem[]>([]);

  const [selectedState, setSelectedState] = useState('');
  const [selectedDistrict, setSelectedDistrict] = useState('');
  const [selectedComplex, setSelectedComplex] = useState('');
  const [selectedCourt, setSelectedCourt] = useState('');
  const [date, setDate] = useState<Date | undefined>(new Date());
  
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    async function fetchStates() {
      const stateData = await getStates();
      setStates(stateData);
    }
    fetchStates();
  }, []);

  const handleStateChange = async (stateId: string) => {
    setSelectedState(stateId);
    setSelectedDistrict('');
    setSelectedComplex('');
    setSelectedCourt('');
    setDistricts([]);
    setComplexes([]);
    setCourts([]);
    if (stateId) {
      const districtData = await getDistricts(stateId);
      setDistricts(districtData);
    }
  };
  
  const handleDistrictChange = async (districtId: string) => {
    setSelectedDistrict(districtId);
    setSelectedComplex('');
    setSelectedCourt('');
    setComplexes([]);
    setCourts([]);
    if (districtId) {
      const complexData = await getCourtComplexes(districtId);
      setComplexes(complexData);
    }
  };

  const handleComplexChange = async (complexId: string) => {
    setSelectedComplex(complexId);
    setSelectedCourt('');
    setCourts([]);
    if (complexId) {
      const courtData = await getCourts(complexId);
      setCourts(courtData);
    }
  };
  
  const handleDownload = () => {
    if (!selectedState || !selectedDistrict || !selectedComplex || !date) {
        toast({
            variant: "destructive",
            title: "Missing Information",
            description: "Please select state, district, court complex and date.",
        });
        return;
    }
    
    setIsLoading(true);
    toast({
        title: "Downloading...",
        description: `Your cause list for ${selectedCourt ? courts.find(c=> c.id === selectedCourt)?.name : 'all courts'} is being prepared.`,
    });

    // Simulate PDF download
    setTimeout(() => {
        const pdfContent = `Cause list for ${format(date, 'PPP')}`;
        const blob = new Blob([pdfContent], { type: 'application/pdf' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `causelist_${selectedComplex}_${format(date, 'yyyy-MM-dd')}.pdf`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
        URL.revokeObjectURL(url);
        
        setIsLoading(false);
        toast({
            title: "Success!",
            description: "Cause list downloaded.",
        });
    }, 2000);
  };

  return (
    <Card className="w-full max-w-2xl mx-auto">
      <CardHeader>
        <CardTitle>Download Cause List</CardTitle>
        <CardDescription>Select court details and date to download the cause list.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Select onValueChange={handleStateChange} value={selectedState}>
          <SelectTrigger><SelectValue placeholder="Select State" /></SelectTrigger>
          <SelectContent>
            {states.map(state => <SelectItem key={state.id} value={state.id}>{state.name}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select onValueChange={handleDistrictChange} value={selectedDistrict} disabled={!selectedState}>
          <SelectTrigger><SelectValue placeholder="Select District" /></SelectTrigger>
          <SelectContent>
            {districts.map(district => <SelectItem key={district.id} value={district.id}>{district.name}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select onValueChange={handleComplexChange} value={selectedComplex} disabled={!selectedDistrict}>
          <SelectTrigger><SelectValue placeholder="Select Court Complex" /></SelectTrigger>
          <SelectContent>
            {complexes.map(complex => <SelectItem key={complex.id} value={complex.id}>{complex.name}</SelectItem>)}
          </SelectContent>
        </Select>

        <Select onValueChange={setSelectedCourt} value={selectedCourt} disabled={!selectedComplex}>
          <SelectTrigger><SelectValue placeholder="Select Court (Optional, all if none)" /></SelectTrigger>
          <SelectContent>
            {courts.map(court => <SelectItem key={court.id} value={court.id}>{court.name}</SelectItem>)}
          </SelectContent>
        </Select>
        
        <Popover>
            <PopoverTrigger asChild>
              <Button
                variant={"outline"}
                className={cn(
                  "w-full justify-start text-left font-normal",
                  !date && "text-muted-foreground"
                )}
              >
                <CalendarIcon className="mr-2 h-4 w-4" />
                {date ? format(date, "PPP") : <span>Pick a date</span>}
              </Button>
            </PopoverTrigger>
            <PopoverContent className="w-auto p-0">
              <Calendar
                mode="single"
                selected={date}
                onSelect={setDate}
                initialFocus
              />
            </PopoverContent>
          </Popover>

        <Button onClick={handleDownload} className="w-full" disabled={isLoading}>
          <Download className="mr-2 h-4 w-4" />
          {isLoading ? 'Downloading...' : 'Download Cause List'}
        </Button>
      </CardContent>
    </Card>
  );
}
