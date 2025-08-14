
export interface DisasterAlert {
  id: string;
  type: 'earthquake' | 'flood' | 'wildfire' | 'tornado' | 'hurricane';
  severity: 1 | 2 | 3 | 4 | 5;
  location: {
    name: string;
    lat: number;
    lng: number;
  };
  date: string;
  description: string;
  status: 'ongoing' | 'imminent' | 'resolved';
}

export interface DisasterHotspot {
  id: string;
  type: string;
  lat: number;
  lng: number;
  magnitude: number;
}

// Mock data for disaster alerts
const mockDisasterAlerts: DisasterAlert[] = [
  {
    id: '1',
    type: 'earthquake',
    severity: 4,
    location: {
      name: 'San Francisco, CA',
      lat: 37.7749,
      lng: -122.4194
    },
    date: '2023-07-15T08:30:00Z',
    description: 'Magnitude 6.2 earthquake detected near San Francisco. Potential for aftershocks.',
    status: 'ongoing'
  },
  {
    id: '2',
    type: 'wildfire',
    severity: 5,
    location: {
      name: 'California Wildlands',
      lat: 34.0522,
      lng: -118.2437
    },
    date: '2023-07-18T14:15:00Z',
    description: 'Large wildfire spreading rapidly due to high winds and dry conditions. Evacuation orders in place.',
    status: 'ongoing'
  },
  {
    id: '3',
    type: 'flood',
    severity: 3,
    location: {
      name: 'New Orleans, LA',
      lat: 29.9511,
      lng: -90.0715
    },
    date: '2023-07-10T23:45:00Z',
    description: 'Flash floods reported in multiple areas following heavy rainfall. Some roads impassable.',
    status: 'ongoing'
  },
  {
    id: '4',
    type: 'hurricane',
    severity: 4,
    location: {
      name: 'Miami, FL',
      lat: 25.7617,
      lng: -80.1918
    },
    date: '2023-07-20T05:20:00Z',
    description: 'Hurricane Maria approaching the coast. Expected landfall within 48 hours. Prepare for evacuation.',
    status: 'imminent'
  },
  {
    id: '5',
    type: 'tornado',
    severity: 3,
    location: {
      name: 'Oklahoma City, OK',
      lat: 35.4676,
      lng: -97.5164
    },
    date: '2023-07-17T18:00:00Z',
    description: 'Tornado warning issued. Multiple sightings reported. Seek shelter immediately.',
    status: 'ongoing'
  }
];

// Mock data for global hotspots
const mockDisasterHotspots: DisasterHotspot[] = [
  {
    id: 'hs1',
    type: 'earthquake',
    lat: 36.204,
    lng: 138.253,
    magnitude: 5.8
  },
  {
    id: 'hs2',
    type: 'wildfire',
    lat: 37.7749,
    lng: -122.4194,
    magnitude: 4.2
  },
  {
    id: 'hs3',
    type: 'flood',
    lat: 19.076,
    lng: 72.877,
    magnitude: 3.5
  },
  {
    id: 'hs4',
    type: 'hurricane',
    lat: 18.5204,
    lng: -72.3304,
    magnitude: 4.8
  },
  {
    id: 'hs5',
    type: 'wildfire',
    lat: -33.8688,
    lng: 151.2093,
    magnitude: 3.7
  },
  {
    id: 'hs6',
    type: 'earthquake',
    lat: 35.6762,
    lng: 139.6503,
    magnitude: 4.1
  },
  {
    id: 'hs7',
    type: 'flood',
    lat: 14.5995,
    lng: 120.9842,
    magnitude: 3.9
  },
  {
    id: 'hs8',
    type: 'tornado',
    lat: 41.9028,
    lng: 12.4964,
    magnitude: 2.8
  }
];

// Simulated API calls
export const getDisasterAlerts = (): Promise<DisasterAlert[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockDisasterAlerts);
    }, 800);
  });
};

export const getDisasterHotspots = (): Promise<DisasterHotspot[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(mockDisasterHotspots);
    }, 600);
  });
};

export const getDisasterById = (id: string): Promise<DisasterAlert | undefined> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      const disaster = mockDisasterAlerts.find(alert => alert.id === id);
      resolve(disaster);
    }, 300);
  });
};

export const getRecentDisasters = (): Promise<DisasterAlert[]> => {
  return new Promise((resolve) => {
    setTimeout(() => {
      // Return sorted by date (most recent first)
      const sorted = [...mockDisasterAlerts].sort(
        (a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()
      );
      resolve(sorted.slice(0, 3));
    }, 500);
  });
};
