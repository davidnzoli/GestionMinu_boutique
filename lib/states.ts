// /lib/stats.ts (Exemple de service côté serveur)
import { PrismaClient } from "@prisma/client";
import { Console } from "console";

const prisma = new PrismaClient();

// Fonction utilitaire pour obtenir les dates de début et de fin (ex: pour un mois)
// Nous allons simplement utiliser les dates fournies pour la généralité.

interface PeriodData {
  totalVentes: number;
  totalProductionsEntree: number;
  totalProductionsSortie: number;
  totalDepenses: number;
  totalProduitFiniOperationEmballage: number;
}

export async function getAggregatedData(
  startDate: Date,
  endDate: Date
): Promise<PeriodData> {
  // 1. Ventes Totales (Somme du champ `total` du modèle Vente)
  const ventesAggregate = await prisma.vente.aggregate({
    _sum: {
      total: true,
    },
    where: {
      dateVente: {
        gte: startDate, // Greater Than or Equal (Début de la période)
        lte: endDate, // Less Than (Fin de la période)
      },
    },
  });

  const totalVentes = ventesAggregate._sum.total || 0;

  // 1. Agrégation des Entrees
  const EntreeAggregate = await prisma.mouvement.aggregate({
    _sum: {
      quantite: true,
    },
    where: {
      type: "ENTREE",

      produit: {
        // 1. Accès à la relation 'produit' (dans Mouvement)
        is: {
          categorie: {
            // 2. Accès à la relation 'categorie' (dans Produit)
            is: {
              nom: {
                // 3. Filtere sur la colonne 'nom' (dans Catégorie)
                equals: "produit fini",
                mode: "insensitive",
              },
            },
          },
        },
      },

      produitId: {
        not: undefined, // S'assure qu'il s'agit d'une entrée de Produit
      },
      date_mouvement: {
        gte: startDate,
        lte: endDate,
      },
    },
  });
  // 2. Agrégation des Sorties
  const sortiesAggregate = await prisma.mouvement.aggregate({
    _sum: {
      quantite: true,
    },
    where: {
      type: "SORTIE",

      produit: {
        // 1. Accès à la relation 'produit' (dans Mouvement)
        is: {
          categorie: {
            // 2. Accès à la relation 'categorie' (dans Produit)
            is: {
              nom: {
                // 3. Filtere sur la colonne 'nom' (dans Catégorie)
                equals: "produit fini",
                mode: "insensitive",
              },
            },
          },
        },
      },

      produitId: {
        not: undefined, // S'assure qu'il s'agit d'une entrée de Produit
      },
      date_mouvement: {
        gte: startDate,
        lte: endDate,
      },
    },
  });

  const totalProductionsEntree = EntreeAggregate._sum.quantite || 0;
  const totalProductionsSortie = sortiesAggregate._sum.quantite || 0;
  console.log("LES SORTIES: ", totalProductionsSortie);
  const totalProductionsProduitFini = await prisma.emballageOperation.aggregate(
    {
      _sum: {
        quantiteProduit: true,
      },
      where: {
        date_operation: {
          gte: startDate,
          lte: endDate,
        },
      },
    }
  );

  const totalProduitFiniOperationEmballage =
    totalProductionsProduitFini._sum.quantiteProduit || 0;

  // 3. Dépenses Totales (Somme du champ `amount` du modèle Expense)
  const expensesAggregate = await prisma.expense.aggregate({
    _sum: {
      amount: true,
    },
    where: {
      date: {
        gte: startDate,
        lte: endDate,
      },
      // Optionnel : On peut filterer par devise si nécessaire, mais ici on prend toutes les dépenses.
    },
  });

  const totalDepenses = expensesAggregate._sum.amount || 0;

  return {
    totalVentes,
    totalProductionsEntree,
    totalProductionsSortie,
    totalProduitFiniOperationEmballage,
    totalDepenses,
  };
}

// "use client";
// import * as React from "react";
// import { useState, useEffect,useCallback, useRef } from "react";
// import { useReactToPrint } from "react-to-print";
// import { Button } from "@/components/ui/button";
// import Image from "next/image";
// import { Badge } from "@/components/ui/badge";
// import Pagination from "@/components/pagination";
// import {
//   Trash,
//   Edit,
//   Inbox,
//   Loader2,
//   Pencil,
//   Eye,
//   Banknote,
//   FileText,
//   Search,
// } from "lucide-react";
// import { useParams } from "next/navigation";

// import {
//   Archive,
//   ArrowDown,
//   ArrowDownCircle,
//   ArrowUp,
//   ArrowUpCircle,
//   BadgeDollarSign,
//   BanknoteArrowDown,
//   File,
//   Layers,
//   MessageCircle,
//   Package,
//   TriangleAlert,
// } from "lucide-react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import { useRouter } from "next/navigation";
// import {
//   BarChart,
//   Bar,
//   XAxis,
//   YAxis,
//   CartesianGrid,
//   Toolteip,
//   ResponsiveContainer,
// } from "recharts";
// import {
//   Dialog,
//   DialogTrigger,
//   DialogTitle,
//   DialogContent,
// } from "@/components/ui/dialog";
// import AllReport from "@/components/popups/Rapports/AllReport";
// // import AddVente from "@/components/popups/addNews/addVente";
// import { Input } from "@/components/ui/input";
// import { toast } from "sonner";
// const data = [
//   { name: "Janvier", revenue: 4000, revenus: 2400 },
//   { name: "Février", revenue: 3000, revenus: 1398 },
//   { name: "Mars", revenue: 2000, revenus: 9800 },
//   { name: "Avril", revenue: 2780, revenus: 3908 },
//   { name: "Mai", revenue: 1890, revenus: 4800 },
//   { name: "Juin", revenue: 2390, revenus: 3800 },
//   { name: "Juillet", revenue: 3490, revenus: 4300 },
// ];

// interface ItemsCategorie {
//   id: string;
//   nom: string;
//   designation: string;
//   date_categorie: string;
// }

// interface ItemsProduit {
//   id: string;
//   nom: string;
//   unite: string;
//   stock_initial: number | null;
//   seuil_minimum: number | null;
//   date_creation: string;
//   categorie?: ItemsCategorie;
// }
// interface ItemsDepenses {
//   amount: string;
//   devise: string;
// }
// interface Mouvement {
//   id: string;
//   produitId: string;
//   date_mouvement: string;
//   type: string;
//   quantite: string;
//   observation: string;
//   produit?: ItemsProduit;
// }
// interface LigneVente {
//   quantite: number;
//   produitId: string;
//   produit?: ItemsProduit;
// }
// interface Client {
//   id: string;
//   nom: string;
// }
// interface VenteItem {
//   id: string;
//   client: Client | null;
//   clientId: string;
//   createdAt: string;
//   total: number;
//   ligneVente: LigneVente[];
// }

// interface VentesResponse {
//   data: VenteItem[];
// }
// // DASHBOARD(page.tsx)
// // ... (imports existants) ...
// import {
//   Select, // Import pour le sélecteur de période
//   SelectContent,
//   SelectItem,
//   SelectTrigger,
//   SelectValue,
// } from "@/components/ui/select";
// // ... (autres imports) ...

// // Interface pour les nouvelles statistiques agrégées
// interface AggregatedStats {
//     totalVentes: number;
//     totalProductions: number;
//     totalDepenses: number;
// }

// export defaulte function ChartDemo() {
//     // ... (Hooks existants) ...
//      const params = useParams();
// const id = params?.id;
// const componentRef = useRef<HTMLDivElement>(null);
// const [loading, setLoading] = useState(true);
// const [open, setOpen] = useState(false);
// const [opens, setOpens] = useState(false);
// const [produit, setProduit] = useState<ItemsProduit[]>([]);
// const [vente, setVente] = useState<VenteItem | null>(null);
// const [depense, setDepense] = useState<ItemsDepenses[]>([]);
// const [entree, setEntree] = useState(0);
// const [sortie, setSortie] = useState(0);
// const [totalStockInitial, setTotalStockInitial] = useState(0);
// const [totalDepense, setTotalDepense] = useState(0);
// const [ventes, setVentes] = useState<VenteItem[]>([]);
// const [currentPage, setCurrentPage] = useState(1);
// const [ventesPerPage] = useState(7);
// const [detailsOpenId, setDetailsOpenId] = useState<string | null>(null);
// const [printAfterLoad, setPrintAfterLoad] = useState(false);

// const totalVentes = ventes ? ventes.length : 0;
// const totalPages = Math.ceil(totalVentes / ventesPerPage);
// const indexOfLastVente = currentPage * ventesPerPage;
// const indexOfFirstVente = indexOfLastVente - ventesPerPage;
// const currentVentes = ventes.slice(indexOfFirstVente, indexOfLastVente);
//   // Nouveaux états pour les statistiques agrégées
//   const [stats, setStats] = useState<AggregatedStats>({
//       totalVentes: 0,
//       totalProductions: 0,
//       totalDepenses: 0,
//   });

//     const handleVentesAdded = (vente: VenteItem) => {
//   setVentes((prev) => [vente, ...prev]);
// };

//   // const fetchVentes = async () => {
//   //   try {
//   //     setLoading(true);
//   //     const res = await fetch("/api/ventes");
//   //     const resulte: VentesResponse = await res.json();
//   //     if (res.ok && resulte) {
//   //       setVentes(resulte.data || []);
//   //       setPrintAfterLoad(true);
//   //       // toast.success("Vente récupérée !");
//   //     } else {
//   //       toast.error("Vente introuvable");
//   //     }
//   //   } catch (error) {
//   //     console.error("Erreur lors de la récupération des ventes :", error);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   useEffect(() => {
//     // fetchDepense();
//     // fetchProduits();
//     // fetchMouvements();
//     // fetchVentes();
//     // const handleVenteAdded = () => fetchVentes();
//     // window.addEventListener("venteAdded", handleVenteAdded);
//     // return () => window.removeEventListener("venteAdded", handleVenteAdded);
//   }, []);

//   // const fetchMouvements = async () => {
//   //   setLoading(true);
//   //   try {
//   //     const res = await fetch("/api/mouvements");
//   //     const data: { data: Mouvement[] } = await res.json();

//   //     const mouvementsEntree = data.data?.filteer(
//   //       (mouvement: Mouvement) => mouvement.type === "ENTREE"
//   //     );
//   //     const totalEntree = mouvementsEntree.reduce(
//   //       (acc: number, mouvement: Mouvement) => acc + Number(mouvement.quantite),
//   //       0
//   //     );

//   //     const mouvementsSortie = data.data.filteer(
//   //       (mouvement: Mouvement) => mouvement.type === "SORTIE"
//   //     );
//   //     const totalSortie = mouvementsSortie.reduce(
//   //       (acc: number, mouvement: Mouvement) => acc + Number(mouvement.quantite),
//   //       0
//   //     );
//   //     setEntree(totalEntree);
//   //     setSortie(totalSortie);
//   //   } catch (error) {
//   //     console.error("Erreur lors de la récupération des mouvements :", error);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   // const fetchDepense = async () => {
//   //   setLoading(true);
//   //   try {
//   //     const res = await fetch("/api/expenses");

//   //     if (res.ok) {
//   //       const data: { data: ItemsDepenses[] } = await res.json();

//   //       const depensesArray = Array.isArray(data.data) ? data.data : [];
//   //       const depenseAvecStock = depensesArray.filteer(
//   //         (depense) => Number(depense.amount) > 0
//   //       );
//   //       const totalDepense = depenseAvecStock.reduce(
//   //         (acc: number, depense) => acc + Number(depense.amount),
//   //         0
//   //       );
//   //       setTotalDepense(totalDepense);
//   //       setDepense(depenseAvecStock);
//   //     } else {
//   //       toast.error("Échec de l’enregistrement.");
//   //       return;
//   //     }
//   //   } catch (error) {
//   //     console.error("Erreur lors de la récupération des mouvements :", error);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };
//   // const fetchProduits = async () => {
//   //   setLoading(true);
//   //   try {
//   //     const res = await fetch("/api/produits");
//   //     const data: { data: ItemsProduit[] } = await res.json();

//   //     const produitsAvecStock = data.data.filteer(
//   //       (produit) => Number(produit.stock_initial) > 0
//   //     );

//   //     const totalStockInitials = produitsAvecStock.reduce(
//   //       (acc: number, produit) => acc + Number(produit.stock_initial),
//   //       0
//   //     );
//   //     setTotalStockInitial(totalStockInitials);
//   //     setProduit(produitsAvecStock);
//   //   } catch (error) {
//   //     console.error("Erreur lors de la récupération des mouvements :", error);
//   //   } finally {
//   //     setLoading(false);
//   //   }
//   // };

//   // useEffect(() => {
//   //   const fetchProduits = async () => {
//   //     const res = await fetch("/api/produits");
//   //     const data = await res.json();
//   //     setProduit(data.data);
//   //   };
//   //   fetchProduits();
//   // }, []);

// // État pour la période sélectionnée
// const [selectedPeriod, setSelectedPeriod] = useState<string>('month'); // Valeur par défaut

// // ------------------------------------------------
// // FONCTION UTILITAIRE POUR LES DATES
// // ------------------------------------------------
// const getPeriodDates = (period: string): { startDate: Date, endDate: Date } => {
//     const now = new Date();
//     let startDate = new Date();
//     let endDate = new Date(); // sera ajusté

//     // Définir la fin de la période au début du jour/mois/année suivant
//     if (period === 'day') {
//          startDate.setHours(0, 0, 0, 0);
//          endDate.setDate(now.getDate() + 1);
//         //  endDate.setHours(0, 0, 0, 0);
//     } else if (period === 'month') {
//          startDate = new Date(now.getFullYear(), now.getMonth(), 1);
//          endDate = new Date(now.getFullYear(), now.getMonth() + 1, 1);
//     } else if (period === 'year') {
//          startDate = new Date(now.getFullYear(), 0, 1);
//          endDate = new Date(now.getFullYear() + 1, 0, 1);
//     } else {
//          // Pour 'total' (Toutes les données), on prend une date très ancienne
//          startDate = new Date(2000, 0, 1); // Date ancienne pour tout inclure
//          endDate = new Date(now.getFullYear() + 1, 0, 1);
//     }

//     return { startDate, endDate };
// };

// // ------------------------------------------------
// // NOUVELLE FONCTION DE FETCH
// // ------------------------------------------------
// const fetchAggregatedStats = useCallback(async (period: string) => {
//     setLoading(true);
//     try {
//         const { startDate, endDate } = getPeriodDates(period);

//         // Formatage des dates pour l'URL
//         const startISO = startDate.toISOString().split('T')[0];
//         const endISO = endDate.toISOString().split('T')[0];

//         const res = await fetch(`/api/dashboard-stats?start=${startISO}&end=${endISO}`);
//         const data: AggregatedStats = await res.json();

//         if (res.ok) {
//             setStats(data);
//             toast.success(`Statistiques agrégées pour la période: ${period}.`);
//         } else {
//             toast.error(`Erreur lors de la récupération des stats !`);
//         }
//     } catch (error) {
//         console.error("Erreur lors de la récupération des statistiques:", error);
//         toast.error("Échec de la récupération des statistiques.");
//     } finally {
//         setLoading(false);
//     }
// }, []);

// // ------------------------------------------------
// // MISE À JOUR DU useEffect
// // ------------------------------------------------
// useEffect(() => {
//     // ... (autres fetchs)
//     fetchAggregatedStats(selectedPeriod); // Appel initial
// }, [fetchAggregatedStats, selectedPeriod]); // Se déclenche quand la période change

// // Fonction de gestion du changement du sélecteur
// const handlePeriodChange = (value: string) => {
//     setSelectedPeriod(value);
// };

//     // DASHBOARD(page.tsx) - Dans la fonction ChartDemo()

// // ... (Votre return avant le div principal)

// return (
//     <>
//       {loading ? (
//         <div className="flex justify-center items-center h-full">
//           <Loader2 className="animate-spin h-16 w-16 text-[#1E3A8A]" />
//          </div>
//       ) : (
//         <>
//           <div className="text-gray-500 flex flex-col gap-3 justify-center pb-28 items-center mt-10 lg:mt-0">

//             <div className="flex justify-between items-center w-[100%] pt-9 lg:pt-20">
//               <h1 className="md:text-3xl text-md font-bold flex flex-row items-center gap-2 text-gray-700 text-center justify-center cursor-pointer">
//                 TABLEAU DE BORD
//               </h1>
//               <div className="flex gap-4 items-center">

//                 {/* Sélecteur de Période */}
//                 <Select value={selectedPeriod} onValueChange={handlePeriodChange}>
//                   <SelectTrigger className="w-[180px] lg:text-md text-sm">
//                     <SelectValue placeholder="Sélectionner Période" />
//                   </SelectTrigger>
//                   <SelectContent>
//                     <SelectItem value="total">Depuis le début</SelectItem>
//                     <SelectItem value="year">Cette Année</SelectItem>
//                     <SelectItem value="month">Ce Mois</SelectItem>
//                     <SelectItem value="day">Aujourd'hui</SelectItem>
//                   </SelectContent>
//                 </Select>

//                 {/* Bouton Rapports */}
//                 <Dialog open={opens} onOpenChange={setOpens}>
//                   <DialogTrigger asChild>
//                     {/* ... (Bouton Rapports existant) ... */}
//                   </DialogTrigger>
//                   <AllReport onClosed={() => setOpens(false)} />
//                 </Dialog>
//               </div>
//             </div>

//             {/* --- NOUVEAUX INDICATEURS CLÉS AGRÉGÉS --- */}
//             <h2 className="w-full text-left font-bold text-lg mt-8 text-gray-700">Synthèse de la Période</h2>
//             <div className="grid lg:grid-cols-3 grid-cols-1 w-[100%] gap-3">

//               {/* Carte 1: Ventes Totales */}
//               <div className="w-[100%] h-48 p-4 rounded-sm shadow-sm shadow-gray-200 flex flex-col justify-between bg-white border-l-4 border-blue-500">
//                 <div className="flex justify-between items-start w-full">
//                   <h1 className="text-2xl font-bold text-gray-800">
//                     {stats.totalVentes.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} FC
//                   </h1>
//                   <Banknote className="w-8 h-8 text-blue-500" />
//                 </div>
//                 <div>
//                   <h1 className="font-normal text-md text-gray-500">
//                     VENTES TOTALES
//                   </h1>
//                   <h1 className="text-sm text-gray-400">Période sélectionnée</h1>
//                 </div>
//               </div>

//               {/* Carte 2: Production Totale */}
//               <div className="w-[100%] h-48 p-4 rounded-sm shadow-sm shadow-gray-200 flex flex-col justify-between bg-white border-l-4 border-green-500">
//                 <div className="flex justify-between items-start w-full">
//                   <h1 className="text-2xl font-bold text-gray-800">
//                     {stats.totalProductions.toLocaleString("fr-FR")} Unités
//                   </h1>
//                   <Layers className="w-8 h-8 text-green-500" />
//                 </div>
//                 <div>
//                   <h1 className="font-normal text-md text-gray-500">
//                     PRODUCTION TOTALE
//                   </h1>
//                   <h1 className="text-sm text-gray-400">Quantité produite</h1>
//                 </div>
//               </div>

//               {/* Carte 3: Dépenses Totales */}
//               <div className="w-[100%] h-48 p-4 rounded-sm shadow-sm shadow-gray-200 flex flex-col justify-between bg-white border-l-4 border-red-500">
//                 <div className="flex justify-between items-start w-full">
//                   <h1 className="text-2xl font-bold text-gray-800">
//                     {stats.totalDepenses.toLocaleString("fr-FR", { minimumFractionDigits: 2 })} FC
//                   </h1>
//                   <FileText className="w-8 h-8 text-red-500" />
//                 </div>
//                 <div>
//                   <h1 className="font-normal text-md text-gray-500">
//                     DÉPENSES TOTALES
//                   </h1>
//                   <h1 className="text-sm text-gray-400">Total payé</h1>
//                 </div>
//               </div>
//             </div>
//             {/* --- FIN NOUVEAUX INDICATEURS CLÉS AGRÉGÉS --- */}

//             {/* ... (Reste de votre code existant pour le stock initial, les entrées/sorties et la table de ventes) ... */}

//             {/* --- MISE À JOUR DU GRAPHIQUE --- */}
//             <div className="w-full h-[400px] p-4 rounded-2xl shadow-sm bg-white mt-8">
//               <h2 className="lg:text-md text-[12px] text-primary font-semibold mb-4">
//                 Revenus vs Dépenses (Annuel)
//               </h2>
//               <ResponsiveContainer width="100%" height="100%">
//                 <BarChart data={data}> {/* Utiliser des données agrégées mensuelles réelles ici */}
//                   <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
//                   <XAxis dataKey="name" />
//                   <YAxis />
//                   <Toolteip formatter={(value) => `${value.toLocaleString("fr-FR")} FC`} />
//                   <Bar
//                     dataKey="dépenses" // Renommer la clé pour correspondre aux données réelles
//                     fill="#f87171"
//                     radius={[4, 4, 0, 0]}
//                   />
//                   <Bar
//                     dataKey="revenus" // Renommer la clé pour correspondre aux données réelles
//                     fill="#60a5fa"
//                     radius={[4, 4, 0, 0]}
//                   />
//                 </BarChart>
//               </ResponsiveContainer>
//             </div>
//           </div>
//         </>
//       )}
//     </>
//   );
// }
//     // ... (Reste de votre composant) ...
// // ... (Fin de la fonction ChartDemo) ...