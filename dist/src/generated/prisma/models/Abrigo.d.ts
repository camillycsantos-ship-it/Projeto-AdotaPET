import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Abrigo
 *
 */
export type AbrigoModel = runtime.Types.Result.DefaultSelection<Prisma.$AbrigoPayload>;
export type AggregateAbrigo = {
    _count: AbrigoCountAggregateOutputType | null;
    _avg: AbrigoAvgAggregateOutputType | null;
    _sum: AbrigoSumAggregateOutputType | null;
    _min: AbrigoMinAggregateOutputType | null;
    _max: AbrigoMaxAggregateOutputType | null;
};
export type AbrigoAvgAggregateOutputType = {
    numero: number | null;
    avaliacao: number | null;
};
export type AbrigoSumAggregateOutputType = {
    numero: number | null;
    avaliacao: number | null;
};
export type AbrigoMinAggregateOutputType = {
    id: string | null;
    nome: string | null;
    rua: string | null;
    bairro: string | null;
    numero: number | null;
    complemento: string | null;
    avaliacao: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AbrigoMaxAggregateOutputType = {
    id: string | null;
    nome: string | null;
    rua: string | null;
    bairro: string | null;
    numero: number | null;
    complemento: string | null;
    avaliacao: number | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AbrigoCountAggregateOutputType = {
    id: number;
    nome: number;
    rua: number;
    bairro: number;
    numero: number;
    complemento: number;
    avaliacao: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AbrigoAvgAggregateInputType = {
    numero?: true;
    avaliacao?: true;
};
export type AbrigoSumAggregateInputType = {
    numero?: true;
    avaliacao?: true;
};
export type AbrigoMinAggregateInputType = {
    id?: true;
    nome?: true;
    rua?: true;
    bairro?: true;
    numero?: true;
    complemento?: true;
    avaliacao?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AbrigoMaxAggregateInputType = {
    id?: true;
    nome?: true;
    rua?: true;
    bairro?: true;
    numero?: true;
    complemento?: true;
    avaliacao?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AbrigoCountAggregateInputType = {
    id?: true;
    nome?: true;
    rua?: true;
    bairro?: true;
    numero?: true;
    complemento?: true;
    avaliacao?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AbrigoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Abrigo to aggregate.
     */
    where?: Prisma.AbrigoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Abrigos to fetch.
     */
    orderBy?: Prisma.AbrigoOrderByWithRelationInput | Prisma.AbrigoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AbrigoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Abrigos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Abrigos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Abrigos
    **/
    _count?: true | AbrigoCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: AbrigoAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: AbrigoSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AbrigoMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AbrigoMaxAggregateInputType;
};
export type GetAbrigoAggregateType<T extends AbrigoAggregateArgs> = {
    [P in keyof T & keyof AggregateAbrigo]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAbrigo[P]> : Prisma.GetScalarType<T[P], AggregateAbrigo[P]>;
};
export type AbrigoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AbrigoWhereInput;
    orderBy?: Prisma.AbrigoOrderByWithAggregationInput | Prisma.AbrigoOrderByWithAggregationInput[];
    by: Prisma.AbrigoScalarFieldEnum[] | Prisma.AbrigoScalarFieldEnum;
    having?: Prisma.AbrigoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AbrigoCountAggregateInputType | true;
    _avg?: AbrigoAvgAggregateInputType;
    _sum?: AbrigoSumAggregateInputType;
    _min?: AbrigoMinAggregateInputType;
    _max?: AbrigoMaxAggregateInputType;
};
export type AbrigoGroupByOutputType = {
    id: string;
    nome: string;
    rua: string;
    bairro: string;
    numero: number;
    complemento: string | null;
    avaliacao: number;
    createdAt: Date;
    updatedAt: Date;
    _count: AbrigoCountAggregateOutputType | null;
    _avg: AbrigoAvgAggregateOutputType | null;
    _sum: AbrigoSumAggregateOutputType | null;
    _min: AbrigoMinAggregateOutputType | null;
    _max: AbrigoMaxAggregateOutputType | null;
};
export type GetAbrigoGroupByPayload<T extends AbrigoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AbrigoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AbrigoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AbrigoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AbrigoGroupByOutputType[P]>;
}>>;
export type AbrigoWhereInput = {
    AND?: Prisma.AbrigoWhereInput | Prisma.AbrigoWhereInput[];
    OR?: Prisma.AbrigoWhereInput[];
    NOT?: Prisma.AbrigoWhereInput | Prisma.AbrigoWhereInput[];
    id?: Prisma.StringFilter<"Abrigo"> | string;
    nome?: Prisma.StringFilter<"Abrigo"> | string;
    rua?: Prisma.StringFilter<"Abrigo"> | string;
    bairro?: Prisma.StringFilter<"Abrigo"> | string;
    numero?: Prisma.IntFilter<"Abrigo"> | number;
    complemento?: Prisma.StringNullableFilter<"Abrigo"> | string | null;
    avaliacao?: Prisma.FloatFilter<"Abrigo"> | number;
    createdAt?: Prisma.DateTimeFilter<"Abrigo"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Abrigo"> | Date | string;
};
export type AbrigoOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    rua?: Prisma.SortOrder;
    bairro?: Prisma.SortOrder;
    numero?: Prisma.SortOrder;
    complemento?: Prisma.SortOrderInput | Prisma.SortOrder;
    avaliacao?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AbrigoWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AbrigoWhereInput | Prisma.AbrigoWhereInput[];
    OR?: Prisma.AbrigoWhereInput[];
    NOT?: Prisma.AbrigoWhereInput | Prisma.AbrigoWhereInput[];
    nome?: Prisma.StringFilter<"Abrigo"> | string;
    rua?: Prisma.StringFilter<"Abrigo"> | string;
    bairro?: Prisma.StringFilter<"Abrigo"> | string;
    numero?: Prisma.IntFilter<"Abrigo"> | number;
    complemento?: Prisma.StringNullableFilter<"Abrigo"> | string | null;
    avaliacao?: Prisma.FloatFilter<"Abrigo"> | number;
    createdAt?: Prisma.DateTimeFilter<"Abrigo"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Abrigo"> | Date | string;
}, "id">;
export type AbrigoOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    rua?: Prisma.SortOrder;
    bairro?: Prisma.SortOrder;
    numero?: Prisma.SortOrder;
    complemento?: Prisma.SortOrderInput | Prisma.SortOrder;
    avaliacao?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AbrigoCountOrderByAggregateInput;
    _avg?: Prisma.AbrigoAvgOrderByAggregateInput;
    _max?: Prisma.AbrigoMaxOrderByAggregateInput;
    _min?: Prisma.AbrigoMinOrderByAggregateInput;
    _sum?: Prisma.AbrigoSumOrderByAggregateInput;
};
export type AbrigoScalarWhereWithAggregatesInput = {
    AND?: Prisma.AbrigoScalarWhereWithAggregatesInput | Prisma.AbrigoScalarWhereWithAggregatesInput[];
    OR?: Prisma.AbrigoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AbrigoScalarWhereWithAggregatesInput | Prisma.AbrigoScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Abrigo"> | string;
    nome?: Prisma.StringWithAggregatesFilter<"Abrigo"> | string;
    rua?: Prisma.StringWithAggregatesFilter<"Abrigo"> | string;
    bairro?: Prisma.StringWithAggregatesFilter<"Abrigo"> | string;
    numero?: Prisma.IntWithAggregatesFilter<"Abrigo"> | number;
    complemento?: Prisma.StringNullableWithAggregatesFilter<"Abrigo"> | string | null;
    avaliacao?: Prisma.FloatWithAggregatesFilter<"Abrigo"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Abrigo"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Abrigo"> | Date | string;
};
export type AbrigoCreateInput = {
    id?: string;
    nome: string;
    rua: string;
    bairro: string;
    numero: number;
    complemento?: string | null;
    avaliacao: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AbrigoUncheckedCreateInput = {
    id?: string;
    nome: string;
    rua: string;
    bairro: string;
    numero: number;
    complemento?: string | null;
    avaliacao: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AbrigoUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    rua?: Prisma.StringFieldUpdateOperationsInput | string;
    bairro?: Prisma.StringFieldUpdateOperationsInput | string;
    numero?: Prisma.IntFieldUpdateOperationsInput | number;
    complemento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avaliacao?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AbrigoUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    rua?: Prisma.StringFieldUpdateOperationsInput | string;
    bairro?: Prisma.StringFieldUpdateOperationsInput | string;
    numero?: Prisma.IntFieldUpdateOperationsInput | number;
    complemento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avaliacao?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AbrigoCreateManyInput = {
    id?: string;
    nome: string;
    rua: string;
    bairro: string;
    numero: number;
    complemento?: string | null;
    avaliacao: number;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AbrigoUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    rua?: Prisma.StringFieldUpdateOperationsInput | string;
    bairro?: Prisma.StringFieldUpdateOperationsInput | string;
    numero?: Prisma.IntFieldUpdateOperationsInput | number;
    complemento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avaliacao?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AbrigoUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    rua?: Prisma.StringFieldUpdateOperationsInput | string;
    bairro?: Prisma.StringFieldUpdateOperationsInput | string;
    numero?: Prisma.IntFieldUpdateOperationsInput | number;
    complemento?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    avaliacao?: Prisma.FloatFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AbrigoCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    rua?: Prisma.SortOrder;
    bairro?: Prisma.SortOrder;
    numero?: Prisma.SortOrder;
    complemento?: Prisma.SortOrder;
    avaliacao?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AbrigoAvgOrderByAggregateInput = {
    numero?: Prisma.SortOrder;
    avaliacao?: Prisma.SortOrder;
};
export type AbrigoMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    rua?: Prisma.SortOrder;
    bairro?: Prisma.SortOrder;
    numero?: Prisma.SortOrder;
    complemento?: Prisma.SortOrder;
    avaliacao?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AbrigoMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    rua?: Prisma.SortOrder;
    bairro?: Prisma.SortOrder;
    numero?: Prisma.SortOrder;
    complemento?: Prisma.SortOrder;
    avaliacao?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AbrigoSumOrderByAggregateInput = {
    numero?: Prisma.SortOrder;
    avaliacao?: Prisma.SortOrder;
};
export type FloatFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type AbrigoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    rua?: boolean;
    bairro?: boolean;
    numero?: boolean;
    complemento?: boolean;
    avaliacao?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["abrigo"]>;
export type AbrigoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    rua?: boolean;
    bairro?: boolean;
    numero?: boolean;
    complemento?: boolean;
    avaliacao?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["abrigo"]>;
export type AbrigoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    rua?: boolean;
    bairro?: boolean;
    numero?: boolean;
    complemento?: boolean;
    avaliacao?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
}, ExtArgs["result"]["abrigo"]>;
export type AbrigoSelectScalar = {
    id?: boolean;
    nome?: boolean;
    rua?: boolean;
    bairro?: boolean;
    numero?: boolean;
    complemento?: boolean;
    avaliacao?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AbrigoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nome" | "rua" | "bairro" | "numero" | "complemento" | "avaliacao" | "createdAt" | "updatedAt", ExtArgs["result"]["abrigo"]>;
export type $AbrigoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Abrigo";
    objects: {};
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        nome: string;
        rua: string;
        bairro: string;
        numero: number;
        complemento: string | null;
        avaliacao: number;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["abrigo"]>;
    composites: {};
};
export type AbrigoGetPayload<S extends boolean | null | undefined | AbrigoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AbrigoPayload, S>;
export type AbrigoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AbrigoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AbrigoCountAggregateInputType | true;
};
export interface AbrigoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Abrigo'];
        meta: {
            name: 'Abrigo';
        };
    };
    /**
     * Find zero or one Abrigo that matches the filter.
     * @param {AbrigoFindUniqueArgs} args - Arguments to find a Abrigo
     * @example
     * // Get one Abrigo
     * const abrigo = await prisma.abrigo.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AbrigoFindUniqueArgs>(args: Prisma.SelectSubset<T, AbrigoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AbrigoClient<runtime.Types.Result.GetResult<Prisma.$AbrigoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Abrigo that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AbrigoFindUniqueOrThrowArgs} args - Arguments to find a Abrigo
     * @example
     * // Get one Abrigo
     * const abrigo = await prisma.abrigo.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AbrigoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AbrigoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AbrigoClient<runtime.Types.Result.GetResult<Prisma.$AbrigoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Abrigo that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbrigoFindFirstArgs} args - Arguments to find a Abrigo
     * @example
     * // Get one Abrigo
     * const abrigo = await prisma.abrigo.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AbrigoFindFirstArgs>(args?: Prisma.SelectSubset<T, AbrigoFindFirstArgs<ExtArgs>>): Prisma.Prisma__AbrigoClient<runtime.Types.Result.GetResult<Prisma.$AbrigoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Abrigo that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbrigoFindFirstOrThrowArgs} args - Arguments to find a Abrigo
     * @example
     * // Get one Abrigo
     * const abrigo = await prisma.abrigo.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AbrigoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AbrigoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AbrigoClient<runtime.Types.Result.GetResult<Prisma.$AbrigoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Abrigos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbrigoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Abrigos
     * const abrigos = await prisma.abrigo.findMany()
     *
     * // Get first 10 Abrigos
     * const abrigos = await prisma.abrigo.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const abrigoWithIdOnly = await prisma.abrigo.findMany({ select: { id: true } })
     *
     */
    findMany<T extends AbrigoFindManyArgs>(args?: Prisma.SelectSubset<T, AbrigoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AbrigoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Abrigo.
     * @param {AbrigoCreateArgs} args - Arguments to create a Abrigo.
     * @example
     * // Create one Abrigo
     * const Abrigo = await prisma.abrigo.create({
     *   data: {
     *     // ... data to create a Abrigo
     *   }
     * })
     *
     */
    create<T extends AbrigoCreateArgs>(args: Prisma.SelectSubset<T, AbrigoCreateArgs<ExtArgs>>): Prisma.Prisma__AbrigoClient<runtime.Types.Result.GetResult<Prisma.$AbrigoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Abrigos.
     * @param {AbrigoCreateManyArgs} args - Arguments to create many Abrigos.
     * @example
     * // Create many Abrigos
     * const abrigo = await prisma.abrigo.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AbrigoCreateManyArgs>(args?: Prisma.SelectSubset<T, AbrigoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Abrigos and returns the data saved in the database.
     * @param {AbrigoCreateManyAndReturnArgs} args - Arguments to create many Abrigos.
     * @example
     * // Create many Abrigos
     * const abrigo = await prisma.abrigo.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Abrigos and only return the `id`
     * const abrigoWithIdOnly = await prisma.abrigo.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends AbrigoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AbrigoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AbrigoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Abrigo.
     * @param {AbrigoDeleteArgs} args - Arguments to delete one Abrigo.
     * @example
     * // Delete one Abrigo
     * const Abrigo = await prisma.abrigo.delete({
     *   where: {
     *     // ... filter to delete one Abrigo
     *   }
     * })
     *
     */
    delete<T extends AbrigoDeleteArgs>(args: Prisma.SelectSubset<T, AbrigoDeleteArgs<ExtArgs>>): Prisma.Prisma__AbrigoClient<runtime.Types.Result.GetResult<Prisma.$AbrigoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Abrigo.
     * @param {AbrigoUpdateArgs} args - Arguments to update one Abrigo.
     * @example
     * // Update one Abrigo
     * const abrigo = await prisma.abrigo.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AbrigoUpdateArgs>(args: Prisma.SelectSubset<T, AbrigoUpdateArgs<ExtArgs>>): Prisma.Prisma__AbrigoClient<runtime.Types.Result.GetResult<Prisma.$AbrigoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Abrigos.
     * @param {AbrigoDeleteManyArgs} args - Arguments to filter Abrigos to delete.
     * @example
     * // Delete a few Abrigos
     * const { count } = await prisma.abrigo.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AbrigoDeleteManyArgs>(args?: Prisma.SelectSubset<T, AbrigoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Abrigos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbrigoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Abrigos
     * const abrigo = await prisma.abrigo.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AbrigoUpdateManyArgs>(args: Prisma.SelectSubset<T, AbrigoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Abrigos and returns the data updated in the database.
     * @param {AbrigoUpdateManyAndReturnArgs} args - Arguments to update many Abrigos.
     * @example
     * // Update many Abrigos
     * const abrigo = await prisma.abrigo.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Abrigos and only return the `id`
     * const abrigoWithIdOnly = await prisma.abrigo.updateManyAndReturn({
     *   select: { id: true },
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    updateManyAndReturn<T extends AbrigoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AbrigoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AbrigoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Abrigo.
     * @param {AbrigoUpsertArgs} args - Arguments to update or create a Abrigo.
     * @example
     * // Update or create a Abrigo
     * const abrigo = await prisma.abrigo.upsert({
     *   create: {
     *     // ... data to create a Abrigo
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Abrigo we want to update
     *   }
     * })
     */
    upsert<T extends AbrigoUpsertArgs>(args: Prisma.SelectSubset<T, AbrigoUpsertArgs<ExtArgs>>): Prisma.Prisma__AbrigoClient<runtime.Types.Result.GetResult<Prisma.$AbrigoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Abrigos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbrigoCountArgs} args - Arguments to filter Abrigos to count.
     * @example
     * // Count the number of Abrigos
     * const count = await prisma.abrigo.count({
     *   where: {
     *     // ... the filter for the Abrigos we want to count
     *   }
     * })
    **/
    count<T extends AbrigoCountArgs>(args?: Prisma.Subset<T, AbrigoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AbrigoCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Abrigo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbrigoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
     * @example
     * // Ordered by age ascending
     * // Where email contains prisma.io
     * // Limited to the 10 users
     * const aggregations = await prisma.user.aggregate({
     *   _avg: {
     *     age: true,
     *   },
     *   where: {
     *     email: {
     *       contains: "prisma.io",
     *     },
     *   },
     *   orderBy: {
     *     age: "asc",
     *   },
     *   take: 10,
     * })
    **/
    aggregate<T extends AbrigoAggregateArgs>(args: Prisma.Subset<T, AbrigoAggregateArgs>): Prisma.PrismaPromise<GetAbrigoAggregateType<T>>;
    /**
     * Group by Abrigo.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AbrigoGroupByArgs} args - Group by arguments.
     * @example
     * // Group by city, order by createdAt, get count
     * const result = await prisma.user.groupBy({
     *   by: ['city', 'createdAt'],
     *   orderBy: {
     *     createdAt: true
     *   },
     *   _count: {
     *     _all: true
     *   },
     * })
     *
    **/
    groupBy<T extends AbrigoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AbrigoGroupByArgs['orderBy'];
    } : {
        orderBy?: AbrigoGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AbrigoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAbrigoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Abrigo model
     */
    readonly fields: AbrigoFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Abrigo.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AbrigoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    /**
     * Attaches callbacks for the resolution and/or rejection of the Promise.
     * @param onfulfilled The callback to execute when the Promise is resolved.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of which ever callback is executed.
     */
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    /**
     * Attaches a callback for only the rejection of the Promise.
     * @param onrejected The callback to execute when the Promise is rejected.
     * @returns A Promise for the completion of the callback.
     */
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    /**
     * Attaches a callback that is invoked when the Promise is settled (fulfilled or rejected). The
     * resolved value cannot be modified from the callback.
     * @param onfinally The callback to execute when the Promise is settled (fulfilled or rejected).
     * @returns A Promise for the completion of the callback.
     */
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
/**
 * Fields of the Abrigo model
 */
export interface AbrigoFieldRefs {
    readonly id: Prisma.FieldRef<"Abrigo", 'String'>;
    readonly nome: Prisma.FieldRef<"Abrigo", 'String'>;
    readonly rua: Prisma.FieldRef<"Abrigo", 'String'>;
    readonly bairro: Prisma.FieldRef<"Abrigo", 'String'>;
    readonly numero: Prisma.FieldRef<"Abrigo", 'Int'>;
    readonly complemento: Prisma.FieldRef<"Abrigo", 'String'>;
    readonly avaliacao: Prisma.FieldRef<"Abrigo", 'Float'>;
    readonly createdAt: Prisma.FieldRef<"Abrigo", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Abrigo", 'DateTime'>;
}
/**
 * Abrigo findUnique
 */
export type AbrigoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
    /**
     * Filter, which Abrigo to fetch.
     */
    where: Prisma.AbrigoWhereUniqueInput;
};
/**
 * Abrigo findUniqueOrThrow
 */
export type AbrigoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
    /**
     * Filter, which Abrigo to fetch.
     */
    where: Prisma.AbrigoWhereUniqueInput;
};
/**
 * Abrigo findFirst
 */
export type AbrigoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
    /**
     * Filter, which Abrigo to fetch.
     */
    where?: Prisma.AbrigoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Abrigos to fetch.
     */
    orderBy?: Prisma.AbrigoOrderByWithRelationInput | Prisma.AbrigoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Abrigos.
     */
    cursor?: Prisma.AbrigoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Abrigos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Abrigos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Abrigos.
     */
    distinct?: Prisma.AbrigoScalarFieldEnum | Prisma.AbrigoScalarFieldEnum[];
};
/**
 * Abrigo findFirstOrThrow
 */
export type AbrigoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
    /**
     * Filter, which Abrigo to fetch.
     */
    where?: Prisma.AbrigoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Abrigos to fetch.
     */
    orderBy?: Prisma.AbrigoOrderByWithRelationInput | Prisma.AbrigoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Abrigos.
     */
    cursor?: Prisma.AbrigoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Abrigos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Abrigos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Abrigos.
     */
    distinct?: Prisma.AbrigoScalarFieldEnum | Prisma.AbrigoScalarFieldEnum[];
};
/**
 * Abrigo findMany
 */
export type AbrigoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
    /**
     * Filter, which Abrigos to fetch.
     */
    where?: Prisma.AbrigoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Abrigos to fetch.
     */
    orderBy?: Prisma.AbrigoOrderByWithRelationInput | Prisma.AbrigoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Abrigos.
     */
    cursor?: Prisma.AbrigoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Abrigos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Abrigos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Abrigos.
     */
    distinct?: Prisma.AbrigoScalarFieldEnum | Prisma.AbrigoScalarFieldEnum[];
};
/**
 * Abrigo create
 */
export type AbrigoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
    /**
     * The data needed to create a Abrigo.
     */
    data: Prisma.XOR<Prisma.AbrigoCreateInput, Prisma.AbrigoUncheckedCreateInput>;
};
/**
 * Abrigo createMany
 */
export type AbrigoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Abrigos.
     */
    data: Prisma.AbrigoCreateManyInput | Prisma.AbrigoCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Abrigo createManyAndReturn
 */
export type AbrigoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
    /**
     * The data used to create many Abrigos.
     */
    data: Prisma.AbrigoCreateManyInput | Prisma.AbrigoCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Abrigo update
 */
export type AbrigoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
    /**
     * The data needed to update a Abrigo.
     */
    data: Prisma.XOR<Prisma.AbrigoUpdateInput, Prisma.AbrigoUncheckedUpdateInput>;
    /**
     * Choose, which Abrigo to update.
     */
    where: Prisma.AbrigoWhereUniqueInput;
};
/**
 * Abrigo updateMany
 */
export type AbrigoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Abrigos.
     */
    data: Prisma.XOR<Prisma.AbrigoUpdateManyMutationInput, Prisma.AbrigoUncheckedUpdateManyInput>;
    /**
     * Filter which Abrigos to update
     */
    where?: Prisma.AbrigoWhereInput;
    /**
     * Limit how many Abrigos to update.
     */
    limit?: number;
};
/**
 * Abrigo updateManyAndReturn
 */
export type AbrigoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
    /**
     * The data used to update Abrigos.
     */
    data: Prisma.XOR<Prisma.AbrigoUpdateManyMutationInput, Prisma.AbrigoUncheckedUpdateManyInput>;
    /**
     * Filter which Abrigos to update
     */
    where?: Prisma.AbrigoWhereInput;
    /**
     * Limit how many Abrigos to update.
     */
    limit?: number;
};
/**
 * Abrigo upsert
 */
export type AbrigoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
    /**
     * The filter to search for the Abrigo to update in case it exists.
     */
    where: Prisma.AbrigoWhereUniqueInput;
    /**
     * In case the Abrigo found by the `where` argument doesn't exist, create a new Abrigo with this data.
     */
    create: Prisma.XOR<Prisma.AbrigoCreateInput, Prisma.AbrigoUncheckedCreateInput>;
    /**
     * In case the Abrigo was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AbrigoUpdateInput, Prisma.AbrigoUncheckedUpdateInput>;
};
/**
 * Abrigo delete
 */
export type AbrigoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
    /**
     * Filter which Abrigo to delete.
     */
    where: Prisma.AbrigoWhereUniqueInput;
};
/**
 * Abrigo deleteMany
 */
export type AbrigoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Abrigos to delete
     */
    where?: Prisma.AbrigoWhereInput;
    /**
     * Limit how many Abrigos to delete.
     */
    limit?: number;
};
/**
 * Abrigo without action
 */
export type AbrigoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Abrigo
     */
    select?: Prisma.AbrigoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Abrigo
     */
    omit?: Prisma.AbrigoOmit<ExtArgs> | null;
};
//# sourceMappingURL=Abrigo.d.ts.map