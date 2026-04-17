import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from '../contexts/TranslationContext';
import { ArrowLeft, MapPin, Clock, Phone, Navigation, Ambulance, Building2 } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card } from '../components/ui/card';
import { Badge } from '../components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../components/ui/tabs';
import { MapView } from '../components/MapView';
import { facilities, Facility } from '../data/mockData';

export function CareRecommendation() {
  const navigate = useNavigate();
  const { t } = useTranslation();
  const [selectedFacility, setSelectedFacility] = useState<Facility | null>(facilities[0]);
  const [view, setView] = useState<'map' | 'list'>('list');

  const getFacilityIcon = (type: Facility['type']) => {
    switch (type) {
      case 'hospital':
        return '🏥';
      case 'clinic':
        return '🩺';
      case 'phc':
        return '⚕️';
      case 'ngo':
        return '🤝';
    }
  };

  const getFacilityColor = (type: Facility['type']) => {
    switch (type) {
      case 'hospital':
        return 'bg-red-100 text-red-700 border-red-300';
      case 'clinic':
        return 'bg-blue-100 text-blue-700 border-blue-300';
      case 'phc':
        return 'bg-green-100 text-green-700 border-green-300';
      case 'ngo':
        return 'bg-orange-100 text-orange-700 border-orange-300';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-teal-50 to-white pb-20">
      {/* Header */}
      <div className="bg-teal-600 text-white p-4 rounded-b-3xl shadow-lg">
        <div className="flex items-center gap-3 mb-3">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => navigate(-1)}
            className="text-white hover:bg-teal-700"
          >
            <ArrowLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-2xl font-bold">{t('find_care')}</h1>
        </div>
      </div>

      {/* View Toggle */}
      <div className="p-4">
        <Tabs value={view} onValueChange={(v) => setView(v as 'map' | 'list')} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="list">List View</TabsTrigger>
            <TabsTrigger value="map">Map View</TabsTrigger>
          </TabsList>

          {/* List View */}
          <TabsContent value="list" className="space-y-4 mt-4">
            {/* Emergency Action */}
            <Card className="p-4 bg-red-50 border-2 border-red-200">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-12 h-12 bg-red-500 rounded-full flex items-center justify-center">
                  <Ambulance className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{t('request_medic_team')}</p>
                  <p className="text-sm text-gray-600">For urgent cases</p>
                </div>
              </div>
              <Button
                onClick={() => navigate('/dispatch')}
                className="w-full h-12 bg-red-600 hover:bg-red-700"
              >
                <Ambulance className="w-5 h-5 mr-2" />
                {t('request_medic')}
              </Button>
            </Card>

            {/* Facilities List */}
            <div className="space-y-3">
              {facilities.map((facility) => (
                <Card
                  key={facility.id}
                  className={`p-4 cursor-pointer transition-all ${
                    selectedFacility?.id === facility.id
                      ? 'border-2 border-teal-500 bg-teal-50'
                      : 'hover:shadow-md'
                  }`}
                  onClick={() => setSelectedFacility(facility)}
                >
                  <div className="flex items-start gap-3 mb-3">
                    <div className="text-3xl">{getFacilityIcon(facility.type)}</div>
                    <div className="flex-1">
                      <div className="flex items-start justify-between mb-2">
                        <h3 className="font-semibold text-gray-900 pr-2">{facility.name}</h3>
                        <Badge variant="outline" className={getFacilityColor(facility.type)}>
                          {facility.type.toUpperCase()}
                        </Badge>
                      </div>
                      
                      <div className="grid grid-cols-2 gap-2 mb-3">
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <MapPin className="w-4 h-4" />
                          <span>{facility.distance} km</span>
                        </div>
                        <div className="flex items-center gap-1 text-sm text-gray-600">
                          <Clock className="w-4 h-4" />
                          <span>{facility.eta} min</span>
                        </div>
                      </div>

                      {facility.services.length > 0 && (
                        <div className="mb-3">
                          <p className="text-xs text-gray-600 mb-1">Services:</p>
                          <div className="flex flex-wrap gap-1">
                            {facility.services.slice(0, 3).map((service, idx) => (
                              <span
                                key={idx}
                                className="text-xs bg-gray-100 text-gray-700 px-2 py-0.5 rounded"
                              >
                                {service}
                              </span>
                            ))}
                          </div>
                        </div>
                      )}

                      <div className="flex items-center gap-1 text-sm text-gray-600">
                        <Phone className="w-4 h-4" />
                        <a href={`tel:${facility.contact}`} className="hover:text-teal-600">
                          {facility.contact}
                        </a>
                      </div>
                    </div>
                  </div>

                  {selectedFacility?.id === facility.id && (
                    <div className="grid grid-cols-2 gap-2 pt-3 border-t border-gray-200">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.open(
                            `https://www.google.com/maps/dir/?api=1&destination=${facility.lat},${facility.lng}`,
                            '_blank'
                          );
                        }}
                      >
                        <Navigation className="w-4 h-4 mr-1" />
                        {t('navigate')}
                      </Button>
                      <Button
                        size="sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          window.location.href = `tel:${facility.contact}`;
                        }}
                        className="bg-teal-600 hover:bg-teal-700"
                      >
                        <Phone className="w-4 h-4 mr-1" />
                        Call
                      </Button>
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </TabsContent>

          {/* Map View */}
          <TabsContent value="map" className="mt-4">
            <div className="h-[500px] rounded-xl overflow-hidden shadow-lg">
              <MapView
                facilities={facilities}
                selectedFacility={selectedFacility || undefined}
                showRoute={!!selectedFacility}
              />
            </div>

            {selectedFacility && (
              <Card className="mt-4 p-4">
                <div className="flex items-start gap-3 mb-3">
                  <div className="text-3xl">{getFacilityIcon(selectedFacility.type)}</div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 mb-1">{selectedFacility.name}</h3>
                    <div className="flex items-center gap-3 text-sm text-gray-600">
                      <span>{selectedFacility.distance} km</span>
                      <span>•</span>
                      <span>{selectedFacility.eta} min</span>
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    variant="outline"
                    onClick={() =>
                      window.open(
                        `https://www.google.com/maps/dir/?api=1&destination=${selectedFacility.lat},${selectedFacility.lng}`,
                        '_blank'
                      )
                    }
                  >
                    <Navigation className="w-4 h-4 mr-1" />
                    {t('navigate')}
                  </Button>
                  <Button
                    onClick={() => (window.location.href = `tel:${selectedFacility.contact}`)}
                    className="bg-teal-600 hover:bg-teal-700"
                  >
                    <Phone className="w-4 h-4 mr-1" />
                    Call
                  </Button>
                </div>
              </Card>
            )}
          </TabsContent>
        </Tabs>
      </div>

      {/* Why Recommended */}
      <div className="px-4 pb-8">
        <Card className="p-4 bg-blue-50 border-blue-200">
          <div className="flex gap-3">
            <Building2 className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-medium text-blue-900 mb-1">{t('why_recommended')}</p>
              <p className="text-sm text-blue-800">{t('reason_low')}</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
