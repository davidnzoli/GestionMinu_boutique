// "use client";
// import * as React from "react";
// import { useEffect, useState } from "react";
// import {
//   Table,
//   TableBody,
//   TableCell,
//   TableHead,
//   TableHeader,
//   TableRow,
// } from "@/components/ui/table";
// import {
//   Dialog,
//   DialogTrigger,
//   DialogTitle,
//   DialogContent,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { Button } from "@/components/ui/button";
// import { ArrowRight, Edit, Loader2, MousePointerClick } from "lucide-react";
// import Pagination from "@/components/pagination";
// import AddProduit from "@/components/popups/addNews/addProduit";
// import DeleteProduit from "@/components/popups/DeleteItems/deleteProduct";
// import UpdatedProduit from "@/components/popups/updateItems/updateProduit";
// import { SheetDemoBox } from "@/components/popups/addNews/sheetDemoBox";

// interface ItemsProduit {
//   id: string;
//   nom: string;
//   categorieId: string;
//   stock_initial: number | null;
//   prix: number | null;
//   seuil_minimum: number | null;
//   nombre_bars: number | null;
//   date_creation: string;
//   categorie?: { id: string; nom: string };
// }

// export default function ListeProduits() {
//   const [loading, setLoading] = useState(true);
//   const [open, setOpen] = useState(false);
//   const [opens, setOpens] = useState(false);
//   const [produit, setProduit] = useState<ItemsProduit[]>([]);
//   const [currentPage, setCurrentPage] = useState(1);
//   const [currentPageProduitfin, setCurrentPageProduitfin] = useState(1);
//   const [currentPageMatiere, setCurrentPageMatiere] = useState(1);
//   const [categoriesPerPage] = useState(7);
//   const [selectedProduitId, setSelectedProduitId] = useState<string | null>(
//     null
//   );
//   const [openSheet, setOpenSheet] = useState(false);
//   const [deleteOpenId, setDeleteOpenId] = useState<string | null>(null);

//   const [produitsEmballage, setProduitsEmballage] = useState<ItemsProduit[]>(
//     []
//   );
//   const [produitsFini, setProduitsFini] = useState<ItemsProduit[]>([]);
//   const [produitsMP, setProduitsMP] = useState<ItemsProduit[]>([]);
//   const totalCategories = produitsEmballage?.length || 0;
//   const totalPages = Math.ceil(totalCategories / categoriesPerPage);
//   const indexOfLastCategory = currentPage * categoriesPerPage;
//   const indexOfFirstCategory = indexOfLastCategory - categoriesPerPage;
//   const currentCategories =
//     produitsEmballage?.slice(indexOfFirstCategory, indexOfLastCategory) || [];
//   const handlePageChange = (pageNumber: number) => setCurrentPage(pageNumber);

//   const totalProduitFini = produitsFini?.length || 0;
//   const totalPagesProduitfini = Math.ceil(totalProduitFini / categoriesPerPage);
//   const indexOfLastProduitfini = currentPage * categoriesPerPage;
//   const indexOfFirstProduitfini = indexOfLastProduitfini - categoriesPerPage;
//   const currentProduitfini =produitsFini?.slice(indexOfFirstProduitfini, indexOfLastProduitfini) || [];
//   const handlePageChangeProduitfini = (pageNumber: number) =>
//   setCurrentPageProduitfin(pageNumber);
//   const [searchTerm, setSearchTerm] = useState('');

//   const totalMatiere = produitsMP?.length || 0;
//   const totalPagesMatiere = Math.ceil(totalMatiere / categoriesPerPage);
//   const indexOfLastMatiere = currentPage * categoriesPerPage;
//   const indexOfFirstMatiere = indexOfLastMatiere - categoriesPerPage;
//   const currentMatiere =
//     produitsMP?.slice(indexOfFirstMatiere, indexOfLastMatiere) || [];
//   const handlePageChangeMatiere = (pageNumber: number) =>
//     setCurrentPageMatiere(pageNumber);

//   const handleDelete = (id: string) => {
//     setProduitsMP((prev) => prev.filter((p) => p.id !== id));
//     setProduitsFini((prev) => prev.filter((p) => p.id !== id));
//     setProduitsEmballage((prev) => prev.filter((p) => p.id !== id));
//     setDeleteOpenId(null);
//   };

//   const handleProduitAdded = (nouveauProduit: ItemsProduit) => {
//     setProduit((prev) => [nouveauProduit, ...prev]);
//   };

//   const fetchProduits = async () => {
//     try {
//       setLoading(true);
//       const res = await fetch("/api/produits", { method: "GET" });
//       const result = await res.json();
//       if (!res.ok || !result.success) throw new Error(result.message);

//       const produits = result.data as ItemsProduit[];
//       console.log(
//         "prod::",
//         produits.filter(
//           (p) =>
//             normalizeString(p.categorie?.nom) ===
//             normalizeString("matiere premiere")
//         )
//       );

//       function normalizeString(str: string | undefined) {
//         return str
//           ? str
//               .normalize("NFD") // décompose les accents
//               .replace(/[\u0300-\u036f]/g, "") // supprime les accents
//               .replace(/\s+/g, " ") // remplace plusieurs espaces par un seul
//               .trim() // supprime espaces en début/fin
//               .toLowerCase() // met en minuscules
//           : "";
//       }

//       setProduitsEmballage(
//         produits.filter(
//           (p) =>
//             normalizeString(p.categorie?.nom) === normalizeString("emballage")
//         )
//       );
//       setProduitsFini(
//         produits.filter(
//           (p) =>
//             normalizeString(p.categorie?.nom) ===
//             normalizeString("produit fini")
//         )
//       );
//       setProduitsMP(
//         produits.filter(
//           (p) =>
//             normalizeString(p.categorie?.nom) ===
//             normalizeString("matière première")
//         )
//       );
//     } catch (error) {
//       console.error("Erreur lors de la récupération des produits :", error);
//     } finally {
//       setLoading(false);
//     }
//   };
  
//   const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
//     const newSearchTerm = event.target.value;
//     setSearchTerm(newSearchTerm);

//     // Réinitialiser la pagination de TOUS les tableaux lors d'une nouvelle recherche
//     setCurrentPage(1);
//     setCurrentPageProduitfin(1);
//     setCurrentPageMatiere(1);
//   };


//   useEffect(() => {
//     fetchProduits();
//     const handleProduitAddedEvent = () => fetchProduits();
//     window.addEventListener("produitAdded", handleProduitAddedEvent);

//     return () => {
//       window.removeEventListener("produitAdded", handleProduitAddedEvent);
//     };
//   }, []);

//   return (
//     <>
//       {loading ? (
//         <div className="flex justify-center items-center h-full">
//           <Loader2 className="animate-spin h-16 w-16 text-[#1E3A8A]" />
//         </div>
//       ) : (
//         <>
//           <div className="text-gray-500 flex h-16 bg-[#ffffff] border border-gray-200 p-4 lg:p-9 mb-1 justify-between items-center gap-3.5 mt-15">
//             <Input
//               type="text"
//               className="lg:w-70 w-52 h-12 text-[12px] lg:text-md"
//               placeholder="Filtrer par le nom du produit"
//               // 🟢 AJOUT DE LA LOGIQUE DE FILTRAGE
//               value={searchTerm}
//               onChange={handleSearchChange}
//             />
//             <Dialog open={opens} onOpenChange={setOpens}>
//               <DialogTrigger asChild>
//                 <Button className="bg-[#1E3A8A] cursor-pointer flex items-center">
//                   Ajouter
//                   <ArrowRight className="ml-2 h-4 w-4 " />
//                 </Button>
//               </DialogTrigger>
//               <AddProduit
//                 onClosed={() => setOpens(false)}
//                 onAdd={handleProduitAdded}
//               />
//             </Dialog>
//           </div>

//           {/* Table produits */}
//           <div className="border border-gray-200 p-6 w-[100%] bg-white flex flex-col gap-8">
//             <h2 className="lg:text-xl text-md font-bold text-gray-700">
//               MATIÈRES PREMIÈRES
//             </h2>
//             <Table className="border border-gray-200">
//               <TableHeader className="border border-gray-200 bg-[#eef2fe]">
//                 <TableRow className="border-none">
//                   <TableHead className="lg:text-md text-[12px]">Nom</TableHead>
//                   <TableHead className="lg:text-md text-[12px]">
//                     Categorie
//                   </TableHead>
//                   <TableHead className="lg:text-md text-[12px]">
//                     Reste en Stock
//                   </TableHead>

//                   <TableHead className="lg:text-md text-[12px]">
//                     Création
//                   </TableHead>
//                   <TableHead className="lg:text-md text-[12px]">
//                     ACTIONS
//                   </TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {currentMatiere.length > 0 ? (
//                   currentMatiere.map((p) => (
//                     <TableRow key={p.id}>
//                       <TableCell className="lg:text-md text-[12px]">
//                         {p.nom}
//                       </TableCell>
//                       {/* <TableCell>{p.categorie.nom}</TableCell> */}
//                       <TableCell className="lg:text-md text-[12px]">
//                         {p.categorie ? p.categorie.nom : "—"}
//                       </TableCell>
//                       <TableCell className="lg:text-md text-[12px]">
//                         {p.stock_initial}
//                       </TableCell>
//                       <TableCell className="lg:text-md text-[12px]">
//                         {new Date(p.date_creation).toLocaleString("fr-FR")}
//                       </TableCell>
//                       <TableCell className="lg:text-md text-[12px]">
//                         <div className="flex justify-center gap-2">
//                           <Button
//                             variant="outline"
//                             onClick={() => {
//                               setSelectedProduitId(p.id);
//                               setOpen(true);
//                             }}
//                           >
//                             <Edit className="h-5 w-5" />
//                           </Button>
//                           <DeleteProduit
//                             id={p.id}
//                             open={deleteOpenId === p.id}
//                             onOpenChange={(open) =>
//                               setDeleteOpenId(open ? p.id : null)
//                             }
//                             onDeletes={handleDelete}
//                           />
//                         </div>
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 ) : (
//                   <TableRow>
//                     <TableCell colSpan={7} className="text-center py-10">
//                       <div className="flex lg:text-md text-[12px] flex-col justify-center items-center text-base text-gray-700">
//                         <img
//                           src="/undraw_no-data_ig65.svg"
//                           className="w-48 h-48 mb-4"
//                           alt="aucun produit"
//                         />
//                         Aucun produit trouvé, veuillez ajouter un produit puis
//                         vérifier après.
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//             <h2 className="lg:text-xl text-md font-bold text-gray-700">
//               PRODUITS FINIS
//             </h2>
//             <Table className="border border-gray-200">
//               <TableHeader className="border border-gray-200 bg-[#eef2fe]">
//                 <TableRow className="border-none">
//                   <TableHead className="lg:text-md text-[12px]">Nom</TableHead>
//                   <TableHead className="lg:text-md text-[12px]">
//                     Categorie
//                   </TableHead>
//                   <TableHead className="lg:text-md text-[12px]">
//                     Reste en Stock
//                   </TableHead>
//                   <TableHead className="lg:text-md text-[12px]">Prix</TableHead>
//                   <TableHead className="lg:text-md text-[12px]">
//                     Création
//                   </TableHead>
//                   <TableHead className="lg:text-md text-[12px]">
//                     ACTIONS
//                   </TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {currentProduitfini.length > 0 ? (
//                   currentProduitfini.map((p) => (
//                     <TableRow key={p.id}>
//                       <TableCell className="lg:text-md text-[12px]">
//                         {p.nom}
//                       </TableCell>
//                       <TableCell className="lg:text-md text-[12px]">
//                         {p.categorie ? p.categorie.nom : "—"}
//                       </TableCell>
//                       <TableCell className="lg:text-md text-[12px]">
//                         {p.stock_initial}
//                       </TableCell>
//                       <TableCell className="lg:text-md text-[12px]">
//                         {p.prix}
//                       </TableCell>
//                       <TableCell className="lg:text-md text-[12px]">
//                         {new Date(p.date_creation).toLocaleString("fr-FR")}
//                       </TableCell>
//                       <TableCell>
//                         <div className="flex justify-center gap-2">
//                           <Button
//                             variant="outline"
//                             onClick={() => {
//                               setSelectedProduitId(p.id);
//                               setOpen(true);
//                             }}
//                           >
//                             <Edit className="h-5 w-5" />
//                           </Button>
//                           <DeleteProduit
//                             id={p.id}
//                             open={deleteOpenId === p.id}
//                             onOpenChange={(open) =>
//                               setDeleteOpenId(open ? p.id : null)
//                             }
//                             onDeletes={handleDelete}
//                           />
//                         </div>
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 ) : (
//                   <TableRow>
//                     <TableCell colSpan={7} className="text-center py-10">
//                       <div className="flex lg:text-md lg:text-md text-[12px] flex-col justify-center items-center text-base text-gray-700">
//                         <img
//                           src="/undraw_no-data_ig65.svg"
//                           className="w-48 h-48 mb-4"
//                           alt="aucun produit"
//                         />
//                         Aucun produit trouvé, veuillez ajouter un produit puis
//                         vérifier après.
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//             <h2 className="lg:text-xl text-md font-bold text-gray-700">
//               EMBALLAGES
//             </h2>
//             <Table className="border border-gray-200">
//               <TableHeader className="border border-gray-200 bg-[#eef2fe]">
//                 <TableRow className="border-none">
//                   <TableHead className="lg:text-md text-[12px]">Nom</TableHead>
//                   <TableHead className="lg:text-md text-[12px]">
//                     Stock Initial
//                   </TableHead>
//                   <TableHead className="lg:text-md text-[12px]">
//                     Création
//                   </TableHead>
//                   <TableHead className="text-center lg:text-md text-[12px]">
//                     ACTIONS
//                   </TableHead>
//                 </TableRow>
//               </TableHeader>
//               <TableBody>
//                 {currentCategories.length > 0 ? (
//                   currentCategories.map((p) => (
//                     <TableRow key={p.id}>
//                       <TableCell className="lg:text-md text-[12px]">
//                         {p.nom}
//                       </TableCell>

//                       <TableCell className="lg:text-md text-[12px]">
//                         {p.stock_initial}
//                       </TableCell>
//                       <TableCell className="lg:text-md text-[12px]">
//                         {new Date(p.date_creation).toLocaleString("fr-FR")}
//                       </TableCell>
//                       <TableCell className="lg:text-md text-[12px]">
//                         <div className="flex justify-center gap-2">
//                           <Button
//                             onClick={() => {
//                               setSelectedProduitId(p.id); // <-- récupère l'ID du produit
//                               setOpenSheet(true); // <-- ouvre le sheet
//                             }}
//                           >
//                             <MousePointerClick className="h-5 w-5" />
//                           </Button>

//                           <SheetDemoBox
//                             open={openSheet}
//                             onOpenChange={setOpenSheet}
//                             produitId={selectedProduitId}
//                           />

//                           <Button
//                             variant="outline"
//                             onClick={() => {
//                               setSelectedProduitId(p.id);
//                               setOpen(true);
//                             }}
//                             className="cursor-pointer"
//                           >
//                             <Edit className="h-5 w-5" />
//                           </Button>
//                           <DeleteProduit
//                             id={p.id}
//                             open={deleteOpenId === p.id}
//                             onOpenChange={(open) =>
//                               setDeleteOpenId(open ? p.id : null)
//                             }
//                             onDeletes={handleDelete}
//                           />
//                         </div>
//                       </TableCell>
//                     </TableRow>
//                   ))
//                 ) : (
//                   <TableRow>
//                     <TableCell colSpan={7} className="text-center py-10">
//                       <div className="flex lg:text-md lg:text-md text-[12px] flex-col justify-center items-center text-base text-gray-700">
//                         <img
//                           src="/undraw_no-data_ig65.svg"
//                           className="w-48 h-48 mb-4"
//                           alt="aucun produit"
//                         />
//                         Aucun produit trouvé, veuillez ajouter un produit puis
//                         vérifier après.
//                       </div>
//                     </TableCell>
//                   </TableRow>
//                 )}
//               </TableBody>
//             </Table>
//           </div>

//           {/* Modifier produit */}
//           <Dialog open={open} onOpenChange={setOpen}>
//             <DialogContent>
//               <DialogTitle>Modifier le produit</DialogTitle>
//               {selectedProduitId && (
//                 <UpdatedProduit
//                   id={selectedProduitId}
//                   onClose={() => setOpen(false)}
//                   onUpdate={fetchProduits}
//                 />
//               )}
//             </DialogContent>
//           </Dialog>

//           {/* Pagination */}
//           {produit.length > categoriesPerPage && (
//             <div className="flex justify-center mt-2">
//               <Pagination
//                 currentPage={currentPage}
//                 totalPages={totalPages}
//                 onPageChange={handlePageChange}
//               />
//             </div>
//           )}
//         </>
//       )}
//     </>
//   );
// }

"use client";
import * as React from "react";
import { useEffect, useState, useMemo } from "react"; // 🟢 Ajout de useMemo
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogTrigger,
  DialogTitle,
  DialogContent,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { ArrowRight, Edit, Loader2, MousePointerClick } from "lucide-react";
import Pagination from "@/components/pagination";
import AddProduit from "@/components/popups/addNews/addProduit";
import DeleteProduit from "@/components/popups/DeleteItems/deleteProduct";
import UpdatedProduit from "@/components/popups/updateItems/updateProduit";
import { SheetDemoBox } from "@/components/popups/addNews/sheetDemoBox";

interface ItemsProduit {
  id: string;
  nom: string;
  categorieId: string;
  stock_initial: number | null;
  prix: number | null;
  seuil_minimum: number | null;
  nombre_bars: number | null;
  date_creation: string;
  categorie?: { id: string; nom: string };
}

export default function ListeProduits() {
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false);
  const [opens, setOpens] = useState(false);
  const [produit, setProduit] = useState<ItemsProduit[]>([]);
  
  // États de pagination
  const [currentPageEmballage, setCurrentPageEmballage] = useState(1); // Renommé pour clarté
  const [currentPageProduitfin, setCurrentPageProduitfin] = useState(1);
  const [currentPageMatiere, setCurrentPageMatiere] = useState(1);
  const [categoriesPerPage] = useState(7); // Nombre d'éléments par page

  const [selectedProduitId, setSelectedProduitId] = useState<string | null>(null);
  const [openSheet, setOpenSheet] = useState(false);
  const [deleteOpenId, setDeleteOpenId] = useState<string | null>(null);

  // Données
  const [produitsEmballage, setProduitsEmballage] = useState<ItemsProduit[]>([]);
  const [produitsFini, setProduitsFini] = useState<ItemsProduit[]>([]);
  const [produitsMP, setProduitsMP] = useState<ItemsProduit[]>([]);

  // 🟢 État de recherche
  const [searchTerm, setSearchTerm] = useState('');

  // -----------------------------------------------------------
  // FONCTIONS DE MISE À JOUR DES DONNÉES
  // -----------------------------------------------------------

  const handleDelete = (id: string) => {
    // Supprime l'élément de toutes les listes
    setProduitsMP((prev) => prev.filter((p) => p.id !== id));
    setProduitsFini((prev) => prev.filter((p) => p.id !== id));
    setProduitsEmballage((prev) => prev.filter((p) => p.id !== id));
    setDeleteOpenId(null);
  };

  const handleProduitAdded = (nouveauProduit: ItemsProduit) => {
    setProduit((prev) => [nouveauProduit, ...prev]);
    // Note: fetchProduits est appelé via l'eventListener après l'ajout pour recharger et re-trier
  };

  function normalizeString(str: string | undefined) {
    return str
      ? str
          .normalize("NFD")
          .replace(/[\u0300-\u036f]/g, "")
          .replace(/\s+/g, " ")
          .trim()
          .toLowerCase()
      : "";
  }
  
  const fetchProduits = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/produits", { method: "GET" });
      const result = await res.json();
      if (!res.ok || !result.success) throw new Error(result.message);

      const produits = result.data as ItemsProduit[];

      setProduitsEmballage(
        produits.filter(
          (p) =>
            normalizeString(p.categorie?.nom) === normalizeString("emballage")
        )
      );
      setProduitsFini(
        produits.filter(
          (p) =>
            normalizeString(p.categorie?.nom) ===
            normalizeString("produit fini")
        )
      );
      setProduitsMP(
        produits.filter(
          (p) =>
            normalizeString(p.categorie?.nom) ===
            normalizeString("matière première")
        )
      );
    } catch (error) {
      console.error("Erreur lors de la récupération des produits :", error);
    } finally {
      setLoading(false);
    }
  };

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const newSearchTerm = event.target.value;
    setSearchTerm(newSearchTerm);

    // Réinitialiser la pagination de TOUS les tableaux lors d'une nouvelle recherche
    setCurrentPageEmballage(1);
    setCurrentPageProduitfin(1);
    setCurrentPageMatiere(1);
  };

  // ------------------------------------------------------------------
  // 🟢 LOGIQUE DE FILTRAGE ET PAGINATION POUR MATIÈRES PREMIÈRES (MP)
  // ------------------------------------------------------------------
  const { totalMatiere, totalPagesMatiere, currentMatiere } = useMemo(() => {
      const lowerCaseSearch = searchTerm.toLowerCase();
      
      // Filtrage
      const filtered = produitsMP.filter(p => 
          p.nom.toLowerCase().includes(lowerCaseSearch)
      );

      // Pagination
      const total = filtered.length;
      const totalPages = Math.ceil(total / categoriesPerPage);
      const indexOfLast = currentPageMatiere * categoriesPerPage;
      const indexOfFirst = indexOfLast - categoriesPerPage;
      const current = filtered.slice(indexOfFirst, indexOfLast);
      
      return { totalMatiere: total, totalPagesMatiere: totalPages, currentMatiere: current };
  }, [produitsMP, searchTerm, currentPageMatiere, categoriesPerPage]);

  const handlePageChangeMatiere = (pageNumber: number) => setCurrentPageMatiere(pageNumber);


  // ------------------------------------------------------------------
  // 🟢 LOGIQUE DE FILTRAGE ET PAGINATION POUR PRODUITS FINIS
  // ------------------------------------------------------------------
  const { totalProduitFini, totalPagesProduitfini, currentProduitfini } = useMemo(() => {
      const lowerCaseSearch = searchTerm.toLowerCase();

      // Filtrage
      const filtered = produitsFini.filter(p => 
          p.nom.toLowerCase().includes(lowerCaseSearch)
      );

      // Pagination
      const total = filtered.length;
      const totalPages = Math.ceil(total / categoriesPerPage);
      const indexOfLast = currentPageProduitfin * categoriesPerPage;
      const indexOfFirst = indexOfLast - categoriesPerPage;
      const current = filtered.slice(indexOfFirst, indexOfLast);

      return { totalProduitFini: total, totalPagesProduitfini: totalPages, currentProduitfini: current };
  }, [produitsFini, searchTerm, currentPageProduitfin, categoriesPerPage]);

  const handlePageChangeProduitfini = (pageNumber: number) => setCurrentPageProduitfin(pageNumber);


  // ------------------------------------------------------------------
  // 🟢 LOGIQUE DE FILTRAGE ET PAGINATION POUR EMBALLAGES
  // ------------------------------------------------------------------
  const { totalCategories, totalPagesEmballage, currentCategories } = useMemo(() => {
      const lowerCaseSearch = searchTerm.toLowerCase();

      // Filtrage
      const filtered = produitsEmballage.filter(p => 
          p.nom.toLowerCase().includes(lowerCaseSearch)
      );

      // Pagination
      const total = filtered.length;
      const totalPages = Math.ceil(total / categoriesPerPage);
      const indexOfLast = currentPageEmballage * categoriesPerPage;
      const indexOfFirst = indexOfLast - categoriesPerPage;
      const current = filtered.slice(indexOfFirst, indexOfLast);
      
      return { totalCategories: total, totalPagesEmballage: totalPages, currentCategories: current };
  }, [produitsEmballage, searchTerm, currentPageEmballage, categoriesPerPage]);

  const handlePageChangeEmballage = (pageNumber: number) => setCurrentPageEmballage(pageNumber); 


  useEffect(() => {
    fetchProduits();
    const handleProduitAddedEvent = () => fetchProduits();
    window.addEventListener("produitAdded", handleProduitAddedEvent);

    return () => {
      window.removeEventListener("produitAdded", handleProduitAddedEvent);
    };
  }, []);

  return (
    <>
      {loading ? (
        <div className="flex justify-center items-center h-full">
          <Loader2 className="animate-spin h-16 w-16 text-[#1E3A8A]" />
        </div>
      ) : (
        <>
          <div className="text-gray-500 flex h-16 bg-[#ffffff] border border-gray-200 p-4 lg:p-9 mb-1 justify-between items-center gap-3.5 mt-15">
            <Input
              type="text"
              className="lg:w-70 w-52 h-12 text-[12px] lg:text-md"
              placeholder="Filtrer par le nom du produit"
              value={searchTerm}
              onChange={handleSearchChange}
            />
            <Dialog open={opens} onOpenChange={setOpens}>
              <DialogTrigger asChild>
                <Button className="bg-[#1E3A8A] cursor-pointer flex items-center">
                  Ajouter
                  <ArrowRight className="ml-2 h-4 w-4 " />
                </Button>
              </DialogTrigger>
              <AddProduit
                onClosed={() => setOpens(false)}
                onAdd={handleProduitAdded}
              />
            </Dialog>
          </div>

          {/* Table produits */}
          <div className="border border-gray-200 p-6 w-[100%] bg-white flex flex-col gap-8">
            <h2 className="lg:text-xl text-md font-bold text-gray-700">
              MATIÈRES PREMIÈRES
            </h2>
            <Table className="border border-gray-200">
              <TableHeader className="border border-gray-200 bg-[#eef2fe]">
                <TableRow className="border-none">
                  <TableHead className="lg:text-md text-[12px]">Nom</TableHead>
                  <TableHead className="lg:text-md text-[12px]">
                    Catégorie
                  </TableHead>
                  <TableHead className="lg:text-md text-[12px]">
                    Reste en Stock
                  </TableHead>

                  <TableHead className="lg:text-md text-[12px]">
                    Création
                  </TableHead>
                  <TableHead className="lg:text-md text-[12px]">
                    ACTIONS
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentMatiere.length > 0 ? (
                  currentMatiere.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="lg:text-md text-[12px]">
                        {p.nom}
                      </TableCell>
                      <TableCell className="lg:text-md text-[12px]">
                        {p.categorie ? p.categorie.nom : "—"}
                      </TableCell>
                      <TableCell className="lg:text-md text-[12px]">
                        {p.stock_initial}
                      </TableCell>
                      <TableCell className="lg:text-md text-[12px]">
                        {new Date(p.date_creation).toLocaleString("fr-FR")}
                      </TableCell>
                      <TableCell className="lg:text-md text-[12px]">
                        <div className="flex justify-center gap-2">
                          <Button
                            variant="outline"
                            onClick={() => {
                              setSelectedProduitId(p.id);
                              setOpen(true);
                            }}
                          >
                            <Edit className="h-5 w-5" />
                          </Button>
                          <DeleteProduit
                            id={p.id}
                            open={deleteOpenId === p.id}
                            onOpenChange={(open) =>
                              setDeleteOpenId(open ? p.id : null)
                            }
                            onDeletes={handleDelete}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-10">
                      <div className="flex lg:text-md text-[12px] flex-col justify-center items-center text-base text-gray-700">
                        <img
                          src="/undraw_no-data_ig65.svg"
                          className="w-48 h-48 mb-4"
                          alt="aucun produit"
                        />
                        Aucun produit trouvé, veuillez ajouter un produit puis
                        vérifier après.
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            {/* Pagination Matières Premières */}
            {totalMatiere > categoriesPerPage && (
              <div className="flex justify-center mt-2">
                <Pagination
                  currentPage={currentPageMatiere}
                  totalPages={totalPagesMatiere}
                  onPageChange={handlePageChangeMatiere}
                />
              </div>
            )}
            
            <h2 className="lg:text-xl text-md font-bold text-gray-700">
              PRODUITS FINIS
            </h2>
            <Table className="border border-gray-200">
              <TableHeader className="border border-gray-200 bg-[#eef2fe]">
                <TableRow className="border-none">
                  <TableHead className="lg:text-md text-[12px]">Nom</TableHead>
                  <TableHead className="lg:text-md text-[12px]">
                    Catégorie
                  </TableHead>
                  <TableHead className="lg:text-md text-[12px]">
                    Reste en Stock
                  </TableHead>
                  <TableHead className="lg:text-md text-[12px]">Prix</TableHead>
                  <TableHead className="lg:text-md text-[12px]">
                    Création
                  </TableHead>
                  <TableHead className="lg:text-md text-[12px]">
                    ACTIONS
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentProduitfini.length > 0 ? (
                  currentProduitfini.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="lg:text-md text-[12px]">
                        {p.nom}
                      </TableCell>
                      <TableCell className="lg:text-md text-[12px]">
                        {p.categorie ? p.categorie.nom : "—"}
                      </TableCell>
                      <TableCell className="lg:text-md text-[12px]">
                        {p.stock_initial}
                      </TableCell>
                      <TableCell className="lg:text-md text-[12px]">
                        {p.prix}
                      </TableCell>
                      <TableCell className="lg:text-md text-[12px]">
                        {new Date(p.date_creation).toLocaleString("fr-FR")}
                      </TableCell>
                      <TableCell>
                        <div className="flex justify-center gap-2">
                          <Button
                            variant="outline"
                            onClick={() => {
                              setSelectedProduitId(p.id);
                              setOpen(true);
                            }}
                          >
                            <Edit className="h-5 w-5" />
                          </Button>
                          <DeleteProduit
                            id={p.id}
                            open={deleteOpenId === p.id}
                            onOpenChange={(open) =>
                              setDeleteOpenId(open ? p.id : null)
                            }
                            onDeletes={handleDelete}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-10">
                      <div className="flex lg:text-md lg:text-md text-[12px] flex-col justify-center items-center text-base text-gray-700">
                        <img
                          src="/undraw_no-data_ig65.svg"
                          className="w-48 h-48 mb-4"
                          alt="aucun produit"
                        />
                        Aucun produit trouvé, veuillez ajouter un produit puis
                        vérifier après.
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            {/* Pagination Produits Finis */}
            {totalProduitFini > categoriesPerPage && (
              <div className="flex justify-center mt-2">
                <Pagination
                  currentPage={currentPageProduitfin}
                  totalPages={totalPagesProduitfini}
                  onPageChange={handlePageChangeProduitfini}
                />
              </div>
            )}

            <h2 className="lg:text-xl text-md font-bold text-gray-700">
              EMBALLAGES
            </h2>
            <Table className="border border-gray-200">
              <TableHeader className="border border-gray-200 bg-[#eef2fe]">
                <TableRow className="border-none">
                  <TableHead className="lg:text-md text-[12px]">Nom</TableHead>
                  <TableHead className="lg:text-md text-[12px]">
                    Stock Initial
                  </TableHead>
                  <TableHead className="lg:text-md text-[12px]">
                    Création
                  </TableHead>
                  <TableHead className="text-center lg:text-md text-[12px]">
                    ACTIONS
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {currentCategories.length > 0 ? (
                  currentCategories.map((p) => (
                    <TableRow key={p.id}>
                      <TableCell className="lg:text-md text-[12px]">
                        {p.nom}
                      </TableCell>

                      <TableCell className="lg:text-md text-[12px]">
                        {p.stock_initial}
                      </TableCell>
                      <TableCell className="lg:text-md text-[12px]">
                        {new Date(p.date_creation).toLocaleString("fr-FR")}
                      </TableCell>
                      <TableCell className="lg:text-md text-[12px]">
                        <div className="flex justify-center gap-2">
                          <Button
                            onClick={() => {
                              setSelectedProduitId(p.id); 
                              setOpenSheet(true); 
                            }}
                          >
                            <MousePointerClick className="h-5 w-5" />
                          </Button>

                          <SheetDemoBox
                            open={openSheet}
                            onOpenChange={setOpenSheet}
                            produitId={selectedProduitId}
                          />

                          <Button
                            variant="outline"
                            onClick={() => {
                              setSelectedProduitId(p.id);
                              setOpen(true);
                            }}
                            className="cursor-pointer"
                          >
                            <Edit className="h-5 w-5" />
                          </Button>
                          <DeleteProduit
                            id={p.id}
                            open={deleteOpenId === p.id}
                            onOpenChange={(open) =>
                              setDeleteOpenId(open ? p.id : null)
                            }
                            onDeletes={handleDelete}
                          />
                        </div>
                      </TableCell>
                    </TableRow>
                  ))
                ) : (
                  <TableRow>
                    <TableCell colSpan={7} className="text-center py-10">
                      <div className="flex lg:text-md lg:text-md text-[12px] flex-col justify-center items-center text-base text-gray-700">
                        <img
                          src="/undraw_no-data_ig65.svg"
                          className="w-48 h-48 mb-4"
                          alt="aucun produit"
                        />
                        Aucun produit trouvé, veuillez ajouter un produit puis
                        vérifier après.
                      </div>
                    </TableCell>
                  </TableRow>
                )}
              </TableBody>
            </Table>
            {/* Pagination Emballages */}
            {totalCategories > categoriesPerPage && (
              <div className="flex justify-center mt-2">
                <Pagination
                  currentPage={currentPageEmballage}
                  totalPages={totalPagesEmballage}
                  onPageChange={handlePageChangeEmballage}
                />
              </div>
            )}
          </div>

          {/* Modifier produit */}
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogContent>
              <DialogTitle>Modifier le produit</DialogTitle>
              {selectedProduitId && (
                <UpdatedProduit
                  id={selectedProduitId}
                  onClose={() => setOpen(false)}
                  onUpdate={fetchProduits}
                />
              )}
            </DialogContent>
          </Dialog>
        </>
      )}
    </>
  );
}