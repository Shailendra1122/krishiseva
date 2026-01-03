import { TrendingUp, TrendingDown, BarChart3, Calendar, Wheat, IndianRupee, CloudSun, Leaf } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from '@/components/ui/chart';
import {
  LineChart,
  Line,
  AreaChart,
  Area,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from 'recharts';

// Mock data for yield predictions
const yieldPredictionData = [
  { month: 'Jan', wheat: 2.1, rice: 0, cotton: 0 },
  { month: 'Feb', wheat: 2.3, rice: 0, cotton: 0 },
  { month: 'Mar', wheat: 2.8, rice: 0, cotton: 0 },
  { month: 'Apr', wheat: 3.2, rice: 1.5, cotton: 0.8 },
  { month: 'May', wheat: 0, rice: 2.1, cotton: 1.2 },
  { month: 'Jun', wheat: 0, rice: 2.8, cotton: 1.8 },
  { month: 'Jul', wheat: 0, rice: 3.5, cotton: 2.2 },
  { month: 'Aug', wheat: 0, rice: 4.0, cotton: 2.5 },
  { month: 'Sep', wheat: 0, rice: 3.8, cotton: 2.8 },
  { month: 'Oct', wheat: 1.2, rice: 2.5, cotton: 2.2 },
  { month: 'Nov', wheat: 1.8, rice: 0, cotton: 1.0 },
  { month: 'Dec', wheat: 2.0, rice: 0, cotton: 0 },
];

// Mock data for price trends
const priceTrendData = [
  { month: 'Jul', wheat: 2150, rice: 3200, tomato: 45, onion: 32 },
  { month: 'Aug', wheat: 2180, rice: 3150, tomato: 52, onion: 28 },
  { month: 'Sep', wheat: 2220, rice: 3280, tomato: 38, onion: 35 },
  { month: 'Oct', wheat: 2280, rice: 3350, tomato: 42, onion: 42 },
  { month: 'Nov', wheat: 2350, rice: 3420, tomato: 55, onion: 48 },
  { month: 'Dec', wheat: 2400, rice: 3500, tomato: 48, onion: 52 },
];

// Mock data for seasonal insights
const seasonalCrops = [
  { name: 'Rabi (Winter)', value: 45, crops: ['Wheat', 'Barley', 'Mustard'] },
  { name: 'Kharif (Monsoon)', value: 35, crops: ['Rice', 'Cotton', 'Maize'] },
  { name: 'Zaid (Summer)', value: 20, crops: ['Watermelon', 'Cucumber', 'Moong'] },
];

const COLORS = ['hsl(var(--primary))', 'hsl(var(--accent))', 'hsl(var(--warning))'];

// Monthly rainfall data
const rainfallData = [
  { month: 'Jan', rainfall: 15, optimal: 20 },
  { month: 'Feb', rainfall: 12, optimal: 18 },
  { month: 'Mar', rainfall: 8, optimal: 15 },
  { month: 'Apr', rainfall: 5, optimal: 10 },
  { month: 'May', rainfall: 18, optimal: 25 },
  { month: 'Jun', rainfall: 120, optimal: 150 },
  { month: 'Jul', rainfall: 280, optimal: 300 },
  { month: 'Aug', rainfall: 250, optimal: 280 },
  { month: 'Sep', rainfall: 150, optimal: 180 },
  { month: 'Oct', rainfall: 45, optimal: 60 },
  { month: 'Nov', rainfall: 10, optimal: 15 },
  { month: 'Dec', rainfall: 8, optimal: 12 },
];

const chartConfig = {
  wheat: { label: 'Wheat', color: 'hsl(var(--primary))' },
  rice: { label: 'Rice', color: 'hsl(var(--accent))' },
  cotton: { label: 'Cotton', color: 'hsl(var(--warning))' },
  tomato: { label: 'Tomato', color: 'hsl(var(--destructive))' },
  onion: { label: 'Onion', color: 'hsl(var(--secondary))' },
  rainfall: { label: 'Rainfall', color: 'hsl(var(--primary))' },
  optimal: { label: 'Optimal', color: 'hsl(var(--muted-foreground))' },
};

export function Analytics() {
  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-primary/20 rounded-lg">
                <TrendingUp className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Predicted Yield</p>
                <p className="text-lg font-bold text-foreground">+12%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-accent/10 to-accent/5 border-accent/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-accent/20 rounded-lg">
                <IndianRupee className="h-5 w-5 text-accent" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Avg Price Trend</p>
                <p className="text-lg font-bold text-foreground">+8.5%</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-warning/10 to-warning/5 border-warning/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-warning/20 rounded-lg">
                <CloudSun className="h-5 w-5 text-warning" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Season Status</p>
                <p className="text-lg font-bold text-foreground">Rabi</p>
              </div>
            </div>
          </CardContent>
        </Card>
        
        <Card className="bg-gradient-to-br from-secondary/10 to-secondary/5 border-secondary/20">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-secondary/20 rounded-lg">
                <Leaf className="h-5 w-5 text-secondary-foreground" />
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Best Crop</p>
                <p className="text-lg font-bold text-foreground">Wheat</p>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabbed Analytics */}
      <Tabs defaultValue="yield" className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-muted/50">
          <TabsTrigger value="yield" className="text-xs">
            <Wheat className="h-3 w-3 mr-1" />
            Yield
          </TabsTrigger>
          <TabsTrigger value="price" className="text-xs">
            <BarChart3 className="h-3 w-3 mr-1" />
            Prices
          </TabsTrigger>
          <TabsTrigger value="season" className="text-xs">
            <Calendar className="h-3 w-3 mr-1" />
            Season
          </TabsTrigger>
        </TabsList>

        {/* Yield Predictions Tab */}
        <TabsContent value="yield" className="space-y-4 mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Wheat className="h-4 w-4 text-primary" />
                Crop Yield Predictions (Tons/Hectare)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <AreaChart data={yieldPredictionData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} className="text-muted-foreground" />
                  <YAxis tick={{ fontSize: 10 }} className="text-muted-foreground" />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Area 
                    type="monotone" 
                    dataKey="wheat" 
                    stackId="1"
                    stroke="hsl(var(--primary))" 
                    fill="hsl(var(--primary))" 
                    fillOpacity={0.6}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="rice" 
                    stackId="1"
                    stroke="hsl(var(--accent))" 
                    fill="hsl(var(--accent))" 
                    fillOpacity={0.6}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="cotton" 
                    stackId="1"
                    stroke="hsl(var(--warning))" 
                    fill="hsl(var(--warning))" 
                    fillOpacity={0.6}
                  />
                </AreaChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Yield Insights */}
          <div className="grid grid-cols-1 gap-3">
            <Card className="border-l-4 border-l-primary">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-primary mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Wheat Peak Season</p>
                    <p className="text-xs text-muted-foreground">
                      Best yield expected in March-April. Current soil conditions favor 15% higher yield than last year.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="border-l-4 border-l-accent">
              <CardContent className="p-4">
                <div className="flex items-start gap-3">
                  <TrendingUp className="h-5 w-5 text-accent mt-0.5" />
                  <div>
                    <p className="font-medium text-sm">Rice Monsoon Outlook</p>
                    <p className="text-xs text-muted-foreground">
                      Expected rainfall is 10% above normal. Prepare fields by May for optimal results.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Price Trends Tab */}
        <TabsContent value="price" className="space-y-4 mt-4">
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <IndianRupee className="h-4 w-4 text-primary" />
                Historical Price Trends (₹/Quintal)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[250px] w-full">
                <LineChart data={priceTrendData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Line 
                    type="monotone" 
                    dataKey="wheat" 
                    stroke="hsl(var(--primary))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--primary))' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="rice" 
                    stroke="hsl(var(--accent))" 
                    strokeWidth={2}
                    dot={{ fill: 'hsl(var(--accent))' }}
                  />
                </LineChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Vegetable Prices */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <BarChart3 className="h-4 w-4 text-accent" />
                Vegetable Prices (₹/Kg)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[200px] w-full">
                <BarChart data={priceTrendData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="tomato" fill="hsl(var(--destructive))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="onion" fill="hsl(var(--secondary))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Price Alerts */}
          <div className="space-y-3">
            <h3 className="text-sm font-medium flex items-center gap-2">
              <TrendingUp className="h-4 w-4 text-primary" />
              Price Insights
            </h3>
            <div className="grid gap-2">
              <div className="flex items-center justify-between p-3 bg-primary/5 rounded-lg border border-primary/20">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🌾</span>
                  <span className="text-sm font-medium">Wheat</span>
                </div>
                <div className="flex items-center gap-1 text-primary">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-medium">+11.6%</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-accent/5 rounded-lg border border-accent/20">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🍚</span>
                  <span className="text-sm font-medium">Rice</span>
                </div>
                <div className="flex items-center gap-1 text-accent">
                  <TrendingUp className="h-4 w-4" />
                  <span className="text-sm font-medium">+9.4%</span>
                </div>
              </div>
              <div className="flex items-center justify-between p-3 bg-destructive/5 rounded-lg border border-destructive/20">
                <div className="flex items-center gap-2">
                  <span className="text-lg">🍅</span>
                  <span className="text-sm font-medium">Tomato</span>
                </div>
                <div className="flex items-center gap-1 text-destructive">
                  <TrendingDown className="h-4 w-4" />
                  <span className="text-sm font-medium">-12.7%</span>
                </div>
              </div>
            </div>
          </div>
        </TabsContent>

        {/* Seasonal Insights Tab */}
        <TabsContent value="season" className="space-y-4 mt-4">
          {/* Season Distribution */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <Calendar className="h-4 w-4 text-primary" />
                Seasonal Crop Distribution
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-4">
                <ChartContainer config={chartConfig} className="h-[180px] w-[180px]">
                  <PieChart>
                    <Pie
                      data={seasonalCrops}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={70}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {seasonalCrops.map((_, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <ChartTooltip content={<ChartTooltipContent />} />
                  </PieChart>
                </ChartContainer>
                <div className="flex-1 space-y-2">
                  {seasonalCrops.map((season, index) => (
                    <div key={season.name} className="flex items-center gap-2">
                      <div 
                        className="w-3 h-3 rounded-full" 
                        style={{ backgroundColor: COLORS[index] }}
                      />
                      <div className="flex-1">
                        <p className="text-xs font-medium">{season.name}</p>
                        <p className="text-[10px] text-muted-foreground">
                          {season.crops.join(', ')}
                        </p>
                      </div>
                      <span className="text-xs font-bold">{season.value}%</span>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Rainfall Pattern */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium flex items-center gap-2">
                <CloudSun className="h-4 w-4 text-primary" />
                Monthly Rainfall Pattern (mm)
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ChartContainer config={chartConfig} className="h-[200px] w-full">
                <BarChart data={rainfallData}>
                  <CartesianGrid strokeDasharray="3 3" className="stroke-muted" />
                  <XAxis dataKey="month" tick={{ fontSize: 10 }} />
                  <YAxis tick={{ fontSize: 10 }} />
                  <ChartTooltip content={<ChartTooltipContent />} />
                  <Bar dataKey="rainfall" fill="hsl(var(--primary))" radius={[4, 4, 0, 0]} />
                  <Bar dataKey="optimal" fill="hsl(var(--muted))" radius={[4, 4, 0, 0]} />
                </BarChart>
              </ChartContainer>
            </CardContent>
          </Card>

          {/* Seasonal Recommendations */}
          <Card>
            <CardHeader className="pb-2">
              <CardTitle className="text-sm font-medium">Current Season: Rabi (Winter)</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="p-3 bg-primary/5 rounded-lg border border-primary/20">
                <p className="text-xs font-medium text-primary mb-1">Recommended Crops</p>
                <div className="flex flex-wrap gap-1">
                  {['Wheat', 'Barley', 'Gram', 'Mustard', 'Peas'].map((crop) => (
                    <span 
                      key={crop}
                      className="px-2 py-0.5 bg-primary/10 text-primary text-xs rounded-full"
                    >
                      {crop}
                    </span>
                  ))}
                </div>
              </div>
              
              <div className="p-3 bg-accent/5 rounded-lg border border-accent/20">
                <p className="text-xs font-medium text-accent mb-1">Sowing Window</p>
                <p className="text-xs text-muted-foreground">
                  October 15 - November 30 (Optimal: November 1-15)
                </p>
              </div>
              
              <div className="p-3 bg-warning/5 rounded-lg border border-warning/20">
                <p className="text-xs font-medium text-warning mb-1">Weather Advisory</p>
                <p className="text-xs text-muted-foreground">
                  Cold wave expected in January. Ensure irrigation before frost period.
                </p>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
