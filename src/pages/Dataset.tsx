import { useState, useEffect } from "react";
import { Header } from "@/components/Header";
import { EcosystemBackground } from "@/components/EcosystemBackground";
import { Button } from "@/components/ui/button";
import { ExternalLink, Download, Database, FileSpreadsheet } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

interface DataRow {
  LOCATION: string;
  DATESEQ: string;
  COVER1: string;
  VA1COVER: string;
  ME2LOGHETADS: string;
  VA2LOGHETADS: string;
  ME4LOGGAMBO: string;
  VA4LOGGAMBO: string;
}

const Dataset = () => {
  const [data, setData] = useState<DataRow[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/TimeSeriesLogMeans.csv")
      .then((response) => response.text())
      .then((text) => {
        const lines = text.trim().split("\n");
        const headers = lines[0].split(",");
        const rows = lines.slice(1, 11).map((line) => {
          const values = line.split(",");
          const row: any = {};
          headers.forEach((header, index) => {
            row[header.trim()] = values[index]?.trim() || "";
          });
          return row as DataRow;
        });
        setData(rows);
        setLoading(false);
      })
      .catch((error) => {
        console.error("Error loading CSV:", error);
        setLoading(false);
      });
  }, []);

  const columnDescriptions: Record<string, string> = {
    LOCATION: "TP (Trout Pond), WRHW (Wacissa River Headwaters), WRGP (Goose Pasture)",
    DATESEQ: "Ordinal sample number (1 = September 1999, samples every 4 weeks)",
    COVER1: "Average percent vegetative cover within throw trap",
    VA1COVER: "Variance in percent vegetative cover",
    ME2LOGHETADS: "Average log density of adult Killifish (per 0.5 sq. meter)",
    VA2LOGHETADS: "Variance in log density of adult Killifish",
    ME4LOGGAMBO: "Average log density of adult Mosquitofish (per 0.5 sq. meter)",
    VA4LOGGAMBO: "Variance in log density of adult Mosquitofish",
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-background">
      <EcosystemBackground preyCount={25} predatorCount={12} />

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Header />

        {/* Page Title */}
        <div className="mb-8 animate-fade-in-up">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="font-display text-3xl font-bold text-foreground sm:text-4xl">
                📊 Dataset
              </h1>
              <p className="mt-2 text-muted-foreground">
                Wacissa River Ecological Time Series Data
              </p>
            </div>
            <div className="flex gap-3">
              <a
                href="https://datadryad.org/dataset/doi%3A10.5061/dryad.qjq2bvqpw"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline" className="gap-2">
                  <ExternalLink className="h-4 w-4" />
                  View on Dryad
                </Button>
              </a>
              <a href="/TimeSeriesLogMeans.csv" download>
                <Button variant="default" className="gap-2">
                  <Download className="h-4 w-4" />
                  Download CSV
                </Button>
              </a>
            </div>
          </div>
        </div>

        {/* Dataset Info */}
        <div className="mb-8 animate-fade-in-up animation-delay-100">
          <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft">
            <div className="flex items-start gap-4">
              <div className="p-3 rounded-lg bg-primary/10">
                <Database className="h-6 w-6 text-primary" />
              </div>
              <div>
                <h2 className="font-display text-xl font-semibold text-foreground mb-2">
                  TimeSeriesLogMeans.csv
                </h2>
                <p className="text-muted-foreground mb-4">
                  The datafile contains sampling data from three locations along the Wacissa River, Florida.
                  Each row corresponds to a sampling date at each location, with the first sample (DATESEQ=1) 
                  taken in September 1999. Samples were taken every four weeks.
                </p>
                <div className="flex flex-wrap gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">Locations:</span>
                    <span className="text-muted-foreground">TP, WRHW, WRGP</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-foreground">Species:</span>
                    <span className="text-muted-foreground">
                      🐟 Killifish (H. formosa), 🐠 Mosquitofish (G. holbrooki)
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Data Preview Table */}
        <div className="mb-8 animate-fade-in-up animation-delay-200">
          <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft">
            <div className="flex items-center gap-3 mb-4">
              <FileSpreadsheet className="h-5 w-5 text-primary" />
              <h2 className="font-display text-xl font-semibold text-foreground">
                Data Preview (First 10 Rows)
              </h2>
            </div>

            {loading ? (
              <div className="text-center py-8">
                <div className="animate-spin h-8 w-8 border-4 border-primary border-t-transparent rounded-full mx-auto" />
                <p className="mt-2 text-muted-foreground">Loading data...</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead className="font-semibold">LOCATION</TableHead>
                      <TableHead className="font-semibold">DATESEQ</TableHead>
                      <TableHead className="font-semibold">COVER1</TableHead>
                      <TableHead className="font-semibold">VA1COVER</TableHead>
                      <TableHead className="font-semibold text-prey">ME2LOGHETADS</TableHead>
                      <TableHead className="font-semibold text-prey">VA2LOGHETADS</TableHead>
                      <TableHead className="font-semibold text-predator">ME4LOGGAMBO</TableHead>
                      <TableHead className="font-semibold text-predator">VA4LOGGAMBO</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {data.map((row, index) => (
                      <TableRow key={index}>
                        <TableCell className="font-medium">{row.LOCATION}</TableCell>
                        <TableCell>{row.DATESEQ}</TableCell>
                        <TableCell>{row.COVER1}</TableCell>
                        <TableCell>{row.VA1COVER}</TableCell>
                        <TableCell className="text-prey">{row.ME2LOGHETADS || "—"}</TableCell>
                        <TableCell className="text-prey">{row.VA2LOGHETADS || "—"}</TableCell>
                        <TableCell className="text-predator">{row.ME4LOGGAMBO || "—"}</TableCell>
                        <TableCell className="text-predator">{row.VA4LOGGAMBO || "—"}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </div>
        </div>

        {/* Column Descriptions */}
        <div className="mb-8 animate-fade-in-up animation-delay-300">
          <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              📋 Column Descriptions
            </h2>
            <div className="grid gap-4 md:grid-cols-2">
              {Object.entries(columnDescriptions).map(([column, description]) => (
                <div key={column} className="p-4 rounded-lg bg-muted/30">
                  <h3 className="font-mono font-semibold text-foreground mb-1">{column}</h3>
                  <p className="text-sm text-muted-foreground">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Locations Info */}
        <div className="mb-8 animate-fade-in-up animation-delay-400">
          <div className="rounded-2xl border border-border/50 bg-card/80 backdrop-blur-sm p-6 shadow-soft">
            <h2 className="font-display text-xl font-semibold text-foreground mb-4">
              📍 Sampling Locations
            </h2>
            <div className="grid gap-4 md:grid-cols-3">
              <div className="p-4 rounded-lg bg-blue-500/10 border border-blue-500/20">
                <h3 className="font-semibold text-foreground mb-1">TP - Trout Pond</h3>
                <p className="text-sm text-muted-foreground">
                  A pond habitat within the Wacissa River system
                </p>
              </div>
              <div className="p-4 rounded-lg bg-green-500/10 border border-green-500/20">
                <h3 className="font-semibold text-foreground mb-1">WRHW - Headwaters</h3>
                <p className="text-sm text-muted-foreground">
                  Headwaters of the Wacissa River
                </p>
              </div>
              <div className="p-4 rounded-lg bg-orange-500/10 border border-orange-500/20">
                <h3 className="font-semibold text-foreground mb-1">WRGP - Goose Pasture</h3>
                <p className="text-sm text-muted-foreground">
                  Goose Pasture campground along the Wacissa River
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Data Citation */}
        <div className="animate-fade-in-up animation-delay-500">
          <div className="rounded-2xl border border-primary/30 bg-primary/5 backdrop-blur-sm p-6 shadow-soft">
            <h2 className="font-display text-lg font-semibold text-foreground mb-2">
              📚 Data Citation
            </h2>
            <p className="text-sm text-muted-foreground mb-4">
              If you use this dataset, please cite it appropriately. The data is available from Dryad Digital Repository.
            </p>
            <a
              href="https://datadryad.org/dataset/doi%3A10.5061/dryad.qjq2bvqpw"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-primary hover:underline"
            >
              <ExternalLink className="h-4 w-4" />
              https://datadryad.org/dataset/doi:10.5061/dryad.qjq2bvqpw
            </a>
          </div>
        </div>

        {/* Note about missing data */}
        <div className="mt-6 animate-fade-in-up animation-delay-600">
          <div className="rounded-lg bg-yellow-500/10 border border-yellow-500/20 p-4">
            <p className="text-sm text-muted-foreground">
              <span className="font-semibold text-foreground">⚠️ Note:</span>{" "}
              Some cells are blank where data is not available. These cases reflect sampling periods 
              when the site was not accessible due to flooding on the roads leading to the site.
            </p>
          </div>
        </div>

        {/* Footer */}
        <footer className="mt-12 text-center animate-fade-in-up animation-delay-600">
          <p className="text-sm text-muted-foreground">
            Data from Wacissa River, Florida • Sampling period starting September 1999
          </p>
        </footer>
      </div>
    </div>
  );
};

export default Dataset;
