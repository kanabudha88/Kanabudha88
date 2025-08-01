import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Upload } from 'lucide-react';

export default function Kanabotanica() {
  const [selectedFile, setSelectedFile] = useState(null);
  const [plantInfo, setPlantInfo] = useState(null);

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    setSelectedFile(file);
    // Simulate analysis (in real app, connect to backend/AI model)
    setTimeout(() => {
      setPlantInfo({
        name: 'Ricinus communis (Castor Oil Plant)',
        origin: 'Africa, India',
        description:
          'Large palmate leaves with reddish stems. Used for castor oil production. Seeds are highly toxic if ingested.',
        culturalHistory:
          'Used in Ancient Egypt for lamp oil. Common in African herbalism for protection and cleansing.',
        medicinalUses: [
          'Natural laxative (castor oil)',
          'Anti-inflammatory oil packs',
          'Hair and skin rejuvenation',
        ],
        preparations: [
          'Cold-pressed castor oil',
          'Topical oil packs with warm cloth',
        ],
        spiritualUse: 'Energy cleansing, evil eye protection, grounding rituals.',
        toxicityWarning:
          'Seeds contain ricin, a deadly toxin. Do not ingest raw seeds.',
        industrialUses:
          'Bio-lubricants, soaps, cosmetics, biodiesel.',
      });
    }, 2000);
  };

  return (
    <div className="min-h-screen p-6 bg-green-50 text-gray-900">
      <h1 className="text-4xl font-bold text-center mb-8">🌿 KANABOTANICA</h1>

      <div className="max-w-xl mx-auto bg-white p-6 rounded-2xl shadow-lg">
        <h2 className="text-2xl mb-4">Upload a Plant Image</h2>
        <div className="flex items-center space-x-2">
          <Input type="file" accept="image/*" onChange={handleFileChange} />
          <Button>
            <Upload className="mr-2 h-4 w-4" /> Identify
          </Button>
        </div>

        {plantInfo && (
          <Card className="mt-6">
            <CardContent>
              <h3 className="text-xl font-semibold mb-2">✅ {plantInfo.name}</h3>
              <p><strong>🌍 Origin:</strong> {plantInfo.origin}</p>
              <p><strong>📝 Description:</strong> {plantInfo.description}</p>
              <p><strong>📖 Cultural History:</strong> {plantInfo.culturalHistory}</p>
              <p><strong>🧠 Medicinal Uses:</strong></p>
              <ul className="list-disc list-inside">
                {plantInfo.medicinalUses.map((use, index) => (
                  <li key={index}>{use}</li>
                ))}
              </ul>
              <p><strong>🧪 Preparations:</strong></p>
              <ul className="list-disc list-inside">
                {plantInfo.preparations.map((prep, index) => (
                  <li key={index}>{prep}</li>
                ))}
              </ul>
              <p><strong>🌌 Spiritual Use:</strong> {plantInfo.spiritualUse}</p>
              <p><strong>☠️ Toxicity Warning:</strong> {plantInfo.toxicityWarning}</p>
              <p><strong>🛠️ Industrial Uses:</strong> {plantInfo.industrialUses}</p>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
