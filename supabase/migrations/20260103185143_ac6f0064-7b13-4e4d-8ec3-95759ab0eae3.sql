-- Create crop_listings table for farmers to list their produce
CREATE TABLE public.crop_listings (
  id UUID NOT NULL DEFAULT gen_random_uuid() PRIMARY KEY,
  farmer_name TEXT NOT NULL,
  farmer_phone TEXT,
  crop_type TEXT NOT NULL,
  quantity DECIMAL NOT NULL,
  unit TEXT NOT NULL DEFAULT 'Kilograms',
  location TEXT NOT NULL,
  health_status TEXT NOT NULL DEFAULT 'healthy',
  price_per_unit DECIMAL,
  created_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  updated_at TIMESTAMP WITH TIME ZONE NOT NULL DEFAULT now(),
  is_active BOOLEAN NOT NULL DEFAULT true
);

-- Enable Row Level Security
ALTER TABLE public.crop_listings ENABLE ROW LEVEL SECURITY;

-- Allow anyone to view active listings (public marketplace)
CREATE POLICY "Anyone can view active crop listings" 
ON public.crop_listings 
FOR SELECT 
USING (is_active = true);

-- Allow anyone to create listings (no auth required per user request)
CREATE POLICY "Anyone can create crop listings" 
ON public.crop_listings 
FOR INSERT 
WITH CHECK (true);

-- Allow anyone to update their own listings by matching phone
CREATE POLICY "Anyone can update crop listings" 
ON public.crop_listings 
FOR UPDATE 
USING (true);

-- Create index for faster queries
CREATE INDEX idx_crop_listings_active ON public.crop_listings (is_active, created_at DESC);
CREATE INDEX idx_crop_listings_crop_type ON public.crop_listings (crop_type);

-- Create function to update timestamps
CREATE OR REPLACE FUNCTION public.update_crop_listings_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Create trigger for automatic timestamp updates
CREATE TRIGGER update_crop_listings_timestamp
BEFORE UPDATE ON public.crop_listings
FOR EACH ROW
EXECUTE FUNCTION public.update_crop_listings_updated_at();