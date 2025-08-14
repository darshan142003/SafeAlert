
import React from 'react';
import { Card } from '@/components/ui/card';
import { AlertTriangle } from 'lucide-react';

interface AlertCardProps {
  disasterType: string;
  region: string;
  severity: string;
  confidence: number;
  probability: number;
}

// Define recommended actions based on disaster type
export const recommendedActions: Record<string, string[]> = {
  floods: [
    "Move to higher ground",
    "Avoid walking or driving through flood waters",
    "Follow evacuation orders if issued",
    "Prepare emergency supplies and documents",
    "Stay informed through local media and alerts"
  ],
  landslides: [
    "Move away from the path of a landslide",
    "Listen for unusual sounds that might indicate moving debris",
    "Be especially cautious during periods of intense rainfall",
    "Watch for changes in landscape, water patterns, and utility poles",
    "Prepare for evacuation if advised"
  ]
};

export const AlertCard: React.FC<AlertCardProps> = ({
  disasterType,
  region,
  severity,
  confidence,
  probability
}) => {
  // Determine color based on severity
  const getSeverityColor = () => {
    switch (severity.toLowerCase()) {
      case 'high':
        return 'bg-red-600';
      case 'medium':
        return 'bg-orange-500';
      case 'low':
        return 'bg-yellow-500';
      default:
        return 'bg-blue-500';
    }
  };

  return (
    <Card className="overflow-hidden border-2 border-oxford-blue/20">
      <div className={`${getSeverityColor()} p-4 text-white`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <AlertTriangle className="h-6 w-6 mr-2" />
            <h3 className="text-xl font-bold">{disasterType} Risk</h3>
          </div>
          <div className="text-right">
            <span className="bg-white/20 rounded-full px-3 py-1 text-sm font-medium">
              {severity} Risk
            </span>
          </div>
        </div>
      </div>
      
      <div className="p-4">
        <div className="mb-4">
          <div className="text-gray-700">
            <p><strong>Location:</strong> {region}</p>
          </div>
        </div>
        
        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-gray-100 p-3 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Confidence</div>
            <div className="text-2xl font-bold text-oxford-blue">{confidence}%</div>
          </div>
          <div className="bg-gray-100 p-3 rounded-lg">
            <div className="text-sm text-gray-500 mb-1">Probability</div>
            <div className="text-2xl font-bold text-oxford-blue">{probability}%</div>
          </div>
        </div>
      </div>
    </Card>
  );
};
