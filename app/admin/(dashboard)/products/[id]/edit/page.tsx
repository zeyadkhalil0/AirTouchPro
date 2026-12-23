"use client";

import { useEffect, useState } from "react";
import { notFound } from "next/navigation";
import { supabase } from "@/lib/supabase/client";
import ProductForm from "@/components/admin/ProductForm";
import type { Product } from "@/types";
import { use } from "react";

export default function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [product, setProduct] = useState<Product | null | undefined>(undefined);

  useEffect(() => {
    async function load() {
      const { data, error } = await supabase
        .from("Products")
        .select("*")
        .eq("id", Number(id))
        .single();
      if (error || !data) {
        setProduct(null);
        return;
      }
      setProduct(data);
    }
    load();
  }, [id]);

  if (product === undefined) {
    return (
      <div className="max-w-2xl space-y-6 animate-pulse">
        <div className="flex items-center gap-4 mb-8">
          <div className="w-9 h-9 rounded-lg bg-white/10" />
          <div className="space-y-2">
            <div className="h-7 w-36 rounded bg-white/10" />
            <div className="h-3.5 w-16 rounded bg-white/5" />
          </div>
        </div>
        <div className="space-y-5">
          <div className="h-12 rounded-lg bg-white/5" />
          <div className="h-24 rounded-lg bg-white/5" />
          <div className="grid grid-cols-2 gap-4">
            <div className="h-12 rounded-lg bg-white/5" />
            <div className="h-12 rounded-lg bg-white/5" />
          </div>
          <div className="h-28 rounded-lg bg-white/5" />
          <div className="h-11 w-36 rounded-lg bg-[#ffeb20]/25" />
        </div>
      </div>
    );
  }

  if (product === null) {
    notFound();
  }

  return <ProductForm mode="edit" product={product} />;
}
