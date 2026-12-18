import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Adocao
 *
 */
export type AdocaoModel = runtime.Types.Result.DefaultSelection<Prisma.$AdocaoPayload>;
export type AggregateAdocao = {
    _count: AdocaoCountAggregateOutputType | null;
    _min: AdocaoMinAggregateOutputType | null;
    _max: AdocaoMaxAggregateOutputType | null;
};
export type AdocaoMinAggregateOutputType = {
    id: string | null;
    usuarioId: string | null;
    animalId: string | null;
    status: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AdocaoMaxAggregateOutputType = {
    id: string | null;
    usuarioId: string | null;
    animalId: string | null;
    status: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
};
export type AdocaoCountAggregateOutputType = {
    id: number;
    usuarioId: number;
    animalId: number;
    status: number;
    createdAt: number;
    updatedAt: number;
    _all: number;
};
export type AdocaoMinAggregateInputType = {
    id?: true;
    usuarioId?: true;
    animalId?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AdocaoMaxAggregateInputType = {
    id?: true;
    usuarioId?: true;
    animalId?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
};
export type AdocaoCountAggregateInputType = {
    id?: true;
    usuarioId?: true;
    animalId?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    _all?: true;
};
export type AdocaoAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Adocao to aggregate.
     */
    where?: Prisma.AdocaoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Adocaos to fetch.
     */
    orderBy?: Prisma.AdocaoOrderByWithRelationInput | Prisma.AdocaoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AdocaoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Adocaos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Adocaos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Adocaos
    **/
    _count?: true | AdocaoCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AdocaoMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AdocaoMaxAggregateInputType;
};
export type GetAdocaoAggregateType<T extends AdocaoAggregateArgs> = {
    [P in keyof T & keyof AggregateAdocao]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAdocao[P]> : Prisma.GetScalarType<T[P], AggregateAdocao[P]>;
};
export type AdocaoGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdocaoWhereInput;
    orderBy?: Prisma.AdocaoOrderByWithAggregationInput | Prisma.AdocaoOrderByWithAggregationInput[];
    by: Prisma.AdocaoScalarFieldEnum[] | Prisma.AdocaoScalarFieldEnum;
    having?: Prisma.AdocaoScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AdocaoCountAggregateInputType | true;
    _min?: AdocaoMinAggregateInputType;
    _max?: AdocaoMaxAggregateInputType;
};
export type AdocaoGroupByOutputType = {
    id: string;
    usuarioId: string;
    animalId: string;
    status: string;
    createdAt: Date;
    updatedAt: Date;
    _count: AdocaoCountAggregateOutputType | null;
    _min: AdocaoMinAggregateOutputType | null;
    _max: AdocaoMaxAggregateOutputType | null;
};
export type GetAdocaoGroupByPayload<T extends AdocaoGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AdocaoGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AdocaoGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AdocaoGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AdocaoGroupByOutputType[P]>;
}>>;
export type AdocaoWhereInput = {
    AND?: Prisma.AdocaoWhereInput | Prisma.AdocaoWhereInput[];
    OR?: Prisma.AdocaoWhereInput[];
    NOT?: Prisma.AdocaoWhereInput | Prisma.AdocaoWhereInput[];
    id?: Prisma.StringFilter<"Adocao"> | string;
    usuarioId?: Prisma.StringFilter<"Adocao"> | string;
    animalId?: Prisma.StringFilter<"Adocao"> | string;
    status?: Prisma.StringFilter<"Adocao"> | string;
    createdAt?: Prisma.DateTimeFilter<"Adocao"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Adocao"> | Date | string;
    usuario?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    animal?: Prisma.XOR<Prisma.AnimalScalarRelationFilter, Prisma.AnimalWhereInput>;
};
export type AdocaoOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    animalId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    usuario?: Prisma.UserOrderByWithRelationInput;
    animal?: Prisma.AnimalOrderByWithRelationInput;
};
export type AdocaoWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AdocaoWhereInput | Prisma.AdocaoWhereInput[];
    OR?: Prisma.AdocaoWhereInput[];
    NOT?: Prisma.AdocaoWhereInput | Prisma.AdocaoWhereInput[];
    usuarioId?: Prisma.StringFilter<"Adocao"> | string;
    animalId?: Prisma.StringFilter<"Adocao"> | string;
    status?: Prisma.StringFilter<"Adocao"> | string;
    createdAt?: Prisma.DateTimeFilter<"Adocao"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Adocao"> | Date | string;
    usuario?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    animal?: Prisma.XOR<Prisma.AnimalScalarRelationFilter, Prisma.AnimalWhereInput>;
}, "id">;
export type AdocaoOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    animalId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    _count?: Prisma.AdocaoCountOrderByAggregateInput;
    _max?: Prisma.AdocaoMaxOrderByAggregateInput;
    _min?: Prisma.AdocaoMinOrderByAggregateInput;
};
export type AdocaoScalarWhereWithAggregatesInput = {
    AND?: Prisma.AdocaoScalarWhereWithAggregatesInput | Prisma.AdocaoScalarWhereWithAggregatesInput[];
    OR?: Prisma.AdocaoScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AdocaoScalarWhereWithAggregatesInput | Prisma.AdocaoScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Adocao"> | string;
    usuarioId?: Prisma.StringWithAggregatesFilter<"Adocao"> | string;
    animalId?: Prisma.StringWithAggregatesFilter<"Adocao"> | string;
    status?: Prisma.StringWithAggregatesFilter<"Adocao"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Adocao"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Adocao"> | Date | string;
};
export type AdocaoCreateInput = {
    id?: string;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    usuario: Prisma.UserCreateNestedOneWithoutAdocoesInput;
    animal: Prisma.AnimalCreateNestedOneWithoutAdocoesInput;
};
export type AdocaoUncheckedCreateInput = {
    id?: string;
    usuarioId: string;
    animalId: string;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AdocaoUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    usuario?: Prisma.UserUpdateOneRequiredWithoutAdocoesNestedInput;
    animal?: Prisma.AnimalUpdateOneRequiredWithoutAdocoesNestedInput;
};
export type AdocaoUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    usuarioId?: Prisma.StringFieldUpdateOperationsInput | string;
    animalId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdocaoCreateManyInput = {
    id?: string;
    usuarioId: string;
    animalId: string;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AdocaoUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdocaoUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    usuarioId?: Prisma.StringFieldUpdateOperationsInput | string;
    animalId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdocaoListRelationFilter = {
    every?: Prisma.AdocaoWhereInput;
    some?: Prisma.AdocaoWhereInput;
    none?: Prisma.AdocaoWhereInput;
};
export type AdocaoOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AdocaoCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    animalId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AdocaoMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    animalId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AdocaoMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    usuarioId?: Prisma.SortOrder;
    animalId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
};
export type AdocaoCreateNestedManyWithoutAnimalInput = {
    create?: Prisma.XOR<Prisma.AdocaoCreateWithoutAnimalInput, Prisma.AdocaoUncheckedCreateWithoutAnimalInput> | Prisma.AdocaoCreateWithoutAnimalInput[] | Prisma.AdocaoUncheckedCreateWithoutAnimalInput[];
    connectOrCreate?: Prisma.AdocaoCreateOrConnectWithoutAnimalInput | Prisma.AdocaoCreateOrConnectWithoutAnimalInput[];
    createMany?: Prisma.AdocaoCreateManyAnimalInputEnvelope;
    connect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
};
export type AdocaoUncheckedCreateNestedManyWithoutAnimalInput = {
    create?: Prisma.XOR<Prisma.AdocaoCreateWithoutAnimalInput, Prisma.AdocaoUncheckedCreateWithoutAnimalInput> | Prisma.AdocaoCreateWithoutAnimalInput[] | Prisma.AdocaoUncheckedCreateWithoutAnimalInput[];
    connectOrCreate?: Prisma.AdocaoCreateOrConnectWithoutAnimalInput | Prisma.AdocaoCreateOrConnectWithoutAnimalInput[];
    createMany?: Prisma.AdocaoCreateManyAnimalInputEnvelope;
    connect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
};
export type AdocaoUpdateManyWithoutAnimalNestedInput = {
    create?: Prisma.XOR<Prisma.AdocaoCreateWithoutAnimalInput, Prisma.AdocaoUncheckedCreateWithoutAnimalInput> | Prisma.AdocaoCreateWithoutAnimalInput[] | Prisma.AdocaoUncheckedCreateWithoutAnimalInput[];
    connectOrCreate?: Prisma.AdocaoCreateOrConnectWithoutAnimalInput | Prisma.AdocaoCreateOrConnectWithoutAnimalInput[];
    upsert?: Prisma.AdocaoUpsertWithWhereUniqueWithoutAnimalInput | Prisma.AdocaoUpsertWithWhereUniqueWithoutAnimalInput[];
    createMany?: Prisma.AdocaoCreateManyAnimalInputEnvelope;
    set?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    disconnect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    delete?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    connect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    update?: Prisma.AdocaoUpdateWithWhereUniqueWithoutAnimalInput | Prisma.AdocaoUpdateWithWhereUniqueWithoutAnimalInput[];
    updateMany?: Prisma.AdocaoUpdateManyWithWhereWithoutAnimalInput | Prisma.AdocaoUpdateManyWithWhereWithoutAnimalInput[];
    deleteMany?: Prisma.AdocaoScalarWhereInput | Prisma.AdocaoScalarWhereInput[];
};
export type AdocaoUncheckedUpdateManyWithoutAnimalNestedInput = {
    create?: Prisma.XOR<Prisma.AdocaoCreateWithoutAnimalInput, Prisma.AdocaoUncheckedCreateWithoutAnimalInput> | Prisma.AdocaoCreateWithoutAnimalInput[] | Prisma.AdocaoUncheckedCreateWithoutAnimalInput[];
    connectOrCreate?: Prisma.AdocaoCreateOrConnectWithoutAnimalInput | Prisma.AdocaoCreateOrConnectWithoutAnimalInput[];
    upsert?: Prisma.AdocaoUpsertWithWhereUniqueWithoutAnimalInput | Prisma.AdocaoUpsertWithWhereUniqueWithoutAnimalInput[];
    createMany?: Prisma.AdocaoCreateManyAnimalInputEnvelope;
    set?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    disconnect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    delete?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    connect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    update?: Prisma.AdocaoUpdateWithWhereUniqueWithoutAnimalInput | Prisma.AdocaoUpdateWithWhereUniqueWithoutAnimalInput[];
    updateMany?: Prisma.AdocaoUpdateManyWithWhereWithoutAnimalInput | Prisma.AdocaoUpdateManyWithWhereWithoutAnimalInput[];
    deleteMany?: Prisma.AdocaoScalarWhereInput | Prisma.AdocaoScalarWhereInput[];
};
export type AdocaoCreateNestedManyWithoutUsuarioInput = {
    create?: Prisma.XOR<Prisma.AdocaoCreateWithoutUsuarioInput, Prisma.AdocaoUncheckedCreateWithoutUsuarioInput> | Prisma.AdocaoCreateWithoutUsuarioInput[] | Prisma.AdocaoUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.AdocaoCreateOrConnectWithoutUsuarioInput | Prisma.AdocaoCreateOrConnectWithoutUsuarioInput[];
    createMany?: Prisma.AdocaoCreateManyUsuarioInputEnvelope;
    connect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
};
export type AdocaoUncheckedCreateNestedManyWithoutUsuarioInput = {
    create?: Prisma.XOR<Prisma.AdocaoCreateWithoutUsuarioInput, Prisma.AdocaoUncheckedCreateWithoutUsuarioInput> | Prisma.AdocaoCreateWithoutUsuarioInput[] | Prisma.AdocaoUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.AdocaoCreateOrConnectWithoutUsuarioInput | Prisma.AdocaoCreateOrConnectWithoutUsuarioInput[];
    createMany?: Prisma.AdocaoCreateManyUsuarioInputEnvelope;
    connect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
};
export type AdocaoUpdateManyWithoutUsuarioNestedInput = {
    create?: Prisma.XOR<Prisma.AdocaoCreateWithoutUsuarioInput, Prisma.AdocaoUncheckedCreateWithoutUsuarioInput> | Prisma.AdocaoCreateWithoutUsuarioInput[] | Prisma.AdocaoUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.AdocaoCreateOrConnectWithoutUsuarioInput | Prisma.AdocaoCreateOrConnectWithoutUsuarioInput[];
    upsert?: Prisma.AdocaoUpsertWithWhereUniqueWithoutUsuarioInput | Prisma.AdocaoUpsertWithWhereUniqueWithoutUsuarioInput[];
    createMany?: Prisma.AdocaoCreateManyUsuarioInputEnvelope;
    set?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    disconnect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    delete?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    connect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    update?: Prisma.AdocaoUpdateWithWhereUniqueWithoutUsuarioInput | Prisma.AdocaoUpdateWithWhereUniqueWithoutUsuarioInput[];
    updateMany?: Prisma.AdocaoUpdateManyWithWhereWithoutUsuarioInput | Prisma.AdocaoUpdateManyWithWhereWithoutUsuarioInput[];
    deleteMany?: Prisma.AdocaoScalarWhereInput | Prisma.AdocaoScalarWhereInput[];
};
export type AdocaoUncheckedUpdateManyWithoutUsuarioNestedInput = {
    create?: Prisma.XOR<Prisma.AdocaoCreateWithoutUsuarioInput, Prisma.AdocaoUncheckedCreateWithoutUsuarioInput> | Prisma.AdocaoCreateWithoutUsuarioInput[] | Prisma.AdocaoUncheckedCreateWithoutUsuarioInput[];
    connectOrCreate?: Prisma.AdocaoCreateOrConnectWithoutUsuarioInput | Prisma.AdocaoCreateOrConnectWithoutUsuarioInput[];
    upsert?: Prisma.AdocaoUpsertWithWhereUniqueWithoutUsuarioInput | Prisma.AdocaoUpsertWithWhereUniqueWithoutUsuarioInput[];
    createMany?: Prisma.AdocaoCreateManyUsuarioInputEnvelope;
    set?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    disconnect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    delete?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    connect?: Prisma.AdocaoWhereUniqueInput | Prisma.AdocaoWhereUniqueInput[];
    update?: Prisma.AdocaoUpdateWithWhereUniqueWithoutUsuarioInput | Prisma.AdocaoUpdateWithWhereUniqueWithoutUsuarioInput[];
    updateMany?: Prisma.AdocaoUpdateManyWithWhereWithoutUsuarioInput | Prisma.AdocaoUpdateManyWithWhereWithoutUsuarioInput[];
    deleteMany?: Prisma.AdocaoScalarWhereInput | Prisma.AdocaoScalarWhereInput[];
};
export type AdocaoCreateWithoutAnimalInput = {
    id?: string;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    usuario: Prisma.UserCreateNestedOneWithoutAdocoesInput;
};
export type AdocaoUncheckedCreateWithoutAnimalInput = {
    id?: string;
    usuarioId: string;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AdocaoCreateOrConnectWithoutAnimalInput = {
    where: Prisma.AdocaoWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdocaoCreateWithoutAnimalInput, Prisma.AdocaoUncheckedCreateWithoutAnimalInput>;
};
export type AdocaoCreateManyAnimalInputEnvelope = {
    data: Prisma.AdocaoCreateManyAnimalInput | Prisma.AdocaoCreateManyAnimalInput[];
    skipDuplicates?: boolean;
};
export type AdocaoUpsertWithWhereUniqueWithoutAnimalInput = {
    where: Prisma.AdocaoWhereUniqueInput;
    update: Prisma.XOR<Prisma.AdocaoUpdateWithoutAnimalInput, Prisma.AdocaoUncheckedUpdateWithoutAnimalInput>;
    create: Prisma.XOR<Prisma.AdocaoCreateWithoutAnimalInput, Prisma.AdocaoUncheckedCreateWithoutAnimalInput>;
};
export type AdocaoUpdateWithWhereUniqueWithoutAnimalInput = {
    where: Prisma.AdocaoWhereUniqueInput;
    data: Prisma.XOR<Prisma.AdocaoUpdateWithoutAnimalInput, Prisma.AdocaoUncheckedUpdateWithoutAnimalInput>;
};
export type AdocaoUpdateManyWithWhereWithoutAnimalInput = {
    where: Prisma.AdocaoScalarWhereInput;
    data: Prisma.XOR<Prisma.AdocaoUpdateManyMutationInput, Prisma.AdocaoUncheckedUpdateManyWithoutAnimalInput>;
};
export type AdocaoScalarWhereInput = {
    AND?: Prisma.AdocaoScalarWhereInput | Prisma.AdocaoScalarWhereInput[];
    OR?: Prisma.AdocaoScalarWhereInput[];
    NOT?: Prisma.AdocaoScalarWhereInput | Prisma.AdocaoScalarWhereInput[];
    id?: Prisma.StringFilter<"Adocao"> | string;
    usuarioId?: Prisma.StringFilter<"Adocao"> | string;
    animalId?: Prisma.StringFilter<"Adocao"> | string;
    status?: Prisma.StringFilter<"Adocao"> | string;
    createdAt?: Prisma.DateTimeFilter<"Adocao"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Adocao"> | Date | string;
};
export type AdocaoCreateWithoutUsuarioInput = {
    id?: string;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    animal: Prisma.AnimalCreateNestedOneWithoutAdocoesInput;
};
export type AdocaoUncheckedCreateWithoutUsuarioInput = {
    id?: string;
    animalId: string;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AdocaoCreateOrConnectWithoutUsuarioInput = {
    where: Prisma.AdocaoWhereUniqueInput;
    create: Prisma.XOR<Prisma.AdocaoCreateWithoutUsuarioInput, Prisma.AdocaoUncheckedCreateWithoutUsuarioInput>;
};
export type AdocaoCreateManyUsuarioInputEnvelope = {
    data: Prisma.AdocaoCreateManyUsuarioInput | Prisma.AdocaoCreateManyUsuarioInput[];
    skipDuplicates?: boolean;
};
export type AdocaoUpsertWithWhereUniqueWithoutUsuarioInput = {
    where: Prisma.AdocaoWhereUniqueInput;
    update: Prisma.XOR<Prisma.AdocaoUpdateWithoutUsuarioInput, Prisma.AdocaoUncheckedUpdateWithoutUsuarioInput>;
    create: Prisma.XOR<Prisma.AdocaoCreateWithoutUsuarioInput, Prisma.AdocaoUncheckedCreateWithoutUsuarioInput>;
};
export type AdocaoUpdateWithWhereUniqueWithoutUsuarioInput = {
    where: Prisma.AdocaoWhereUniqueInput;
    data: Prisma.XOR<Prisma.AdocaoUpdateWithoutUsuarioInput, Prisma.AdocaoUncheckedUpdateWithoutUsuarioInput>;
};
export type AdocaoUpdateManyWithWhereWithoutUsuarioInput = {
    where: Prisma.AdocaoScalarWhereInput;
    data: Prisma.XOR<Prisma.AdocaoUpdateManyMutationInput, Prisma.AdocaoUncheckedUpdateManyWithoutUsuarioInput>;
};
export type AdocaoCreateManyAnimalInput = {
    id?: string;
    usuarioId: string;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AdocaoUpdateWithoutAnimalInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    usuario?: Prisma.UserUpdateOneRequiredWithoutAdocoesNestedInput;
};
export type AdocaoUncheckedUpdateWithoutAnimalInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    usuarioId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdocaoUncheckedUpdateManyWithoutAnimalInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    usuarioId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdocaoCreateManyUsuarioInput = {
    id?: string;
    animalId: string;
    status?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AdocaoUpdateWithoutUsuarioInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    animal?: Prisma.AnimalUpdateOneRequiredWithoutAdocoesNestedInput;
};
export type AdocaoUncheckedUpdateWithoutUsuarioInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    animalId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdocaoUncheckedUpdateManyWithoutUsuarioInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    animalId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AdocaoSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    usuarioId?: boolean;
    animalId?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    usuario?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["adocao"]>;
export type AdocaoSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    usuarioId?: boolean;
    animalId?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    usuario?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["adocao"]>;
export type AdocaoSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    usuarioId?: boolean;
    animalId?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    usuario?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["adocao"]>;
export type AdocaoSelectScalar = {
    id?: boolean;
    usuarioId?: boolean;
    animalId?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
};
export type AdocaoOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "usuarioId" | "animalId" | "status" | "createdAt" | "updatedAt", ExtArgs["result"]["adocao"]>;
export type AdocaoInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    usuario?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>;
};
export type AdocaoIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    usuario?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>;
};
export type AdocaoIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    usuario?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    animal?: boolean | Prisma.AnimalDefaultArgs<ExtArgs>;
};
export type $AdocaoPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Adocao";
    objects: {
        usuario: Prisma.$UserPayload<ExtArgs>;
        animal: Prisma.$AnimalPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        usuarioId: string;
        animalId: string;
        status: string;
        createdAt: Date;
        updatedAt: Date;
    }, ExtArgs["result"]["adocao"]>;
    composites: {};
};
export type AdocaoGetPayload<S extends boolean | null | undefined | AdocaoDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AdocaoPayload, S>;
export type AdocaoCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AdocaoFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AdocaoCountAggregateInputType | true;
};
export interface AdocaoDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Adocao'];
        meta: {
            name: 'Adocao';
        };
    };
    /**
     * Find zero or one Adocao that matches the filter.
     * @param {AdocaoFindUniqueArgs} args - Arguments to find a Adocao
     * @example
     * // Get one Adocao
     * const adocao = await prisma.adocao.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AdocaoFindUniqueArgs>(args: Prisma.SelectSubset<T, AdocaoFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AdocaoClient<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Adocao that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AdocaoFindUniqueOrThrowArgs} args - Arguments to find a Adocao
     * @example
     * // Get one Adocao
     * const adocao = await prisma.adocao.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AdocaoFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AdocaoFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdocaoClient<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Adocao that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdocaoFindFirstArgs} args - Arguments to find a Adocao
     * @example
     * // Get one Adocao
     * const adocao = await prisma.adocao.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AdocaoFindFirstArgs>(args?: Prisma.SelectSubset<T, AdocaoFindFirstArgs<ExtArgs>>): Prisma.Prisma__AdocaoClient<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Adocao that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdocaoFindFirstOrThrowArgs} args - Arguments to find a Adocao
     * @example
     * // Get one Adocao
     * const adocao = await prisma.adocao.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AdocaoFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AdocaoFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AdocaoClient<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Adocaos that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdocaoFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Adocaos
     * const adocaos = await prisma.adocao.findMany()
     *
     * // Get first 10 Adocaos
     * const adocaos = await prisma.adocao.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const adocaoWithIdOnly = await prisma.adocao.findMany({ select: { id: true } })
     *
     */
    findMany<T extends AdocaoFindManyArgs>(args?: Prisma.SelectSubset<T, AdocaoFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Adocao.
     * @param {AdocaoCreateArgs} args - Arguments to create a Adocao.
     * @example
     * // Create one Adocao
     * const Adocao = await prisma.adocao.create({
     *   data: {
     *     // ... data to create a Adocao
     *   }
     * })
     *
     */
    create<T extends AdocaoCreateArgs>(args: Prisma.SelectSubset<T, AdocaoCreateArgs<ExtArgs>>): Prisma.Prisma__AdocaoClient<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Adocaos.
     * @param {AdocaoCreateManyArgs} args - Arguments to create many Adocaos.
     * @example
     * // Create many Adocaos
     * const adocao = await prisma.adocao.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AdocaoCreateManyArgs>(args?: Prisma.SelectSubset<T, AdocaoCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Adocaos and returns the data saved in the database.
     * @param {AdocaoCreateManyAndReturnArgs} args - Arguments to create many Adocaos.
     * @example
     * // Create many Adocaos
     * const adocao = await prisma.adocao.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Adocaos and only return the `id`
     * const adocaoWithIdOnly = await prisma.adocao.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends AdocaoCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AdocaoCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Adocao.
     * @param {AdocaoDeleteArgs} args - Arguments to delete one Adocao.
     * @example
     * // Delete one Adocao
     * const Adocao = await prisma.adocao.delete({
     *   where: {
     *     // ... filter to delete one Adocao
     *   }
     * })
     *
     */
    delete<T extends AdocaoDeleteArgs>(args: Prisma.SelectSubset<T, AdocaoDeleteArgs<ExtArgs>>): Prisma.Prisma__AdocaoClient<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Adocao.
     * @param {AdocaoUpdateArgs} args - Arguments to update one Adocao.
     * @example
     * // Update one Adocao
     * const adocao = await prisma.adocao.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AdocaoUpdateArgs>(args: Prisma.SelectSubset<T, AdocaoUpdateArgs<ExtArgs>>): Prisma.Prisma__AdocaoClient<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Adocaos.
     * @param {AdocaoDeleteManyArgs} args - Arguments to filter Adocaos to delete.
     * @example
     * // Delete a few Adocaos
     * const { count } = await prisma.adocao.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AdocaoDeleteManyArgs>(args?: Prisma.SelectSubset<T, AdocaoDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Adocaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdocaoUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Adocaos
     * const adocao = await prisma.adocao.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AdocaoUpdateManyArgs>(args: Prisma.SelectSubset<T, AdocaoUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Adocaos and returns the data updated in the database.
     * @param {AdocaoUpdateManyAndReturnArgs} args - Arguments to update many Adocaos.
     * @example
     * // Update many Adocaos
     * const adocao = await prisma.adocao.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Adocaos and only return the `id`
     * const adocaoWithIdOnly = await prisma.adocao.updateManyAndReturn({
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
    updateManyAndReturn<T extends AdocaoUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AdocaoUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Adocao.
     * @param {AdocaoUpsertArgs} args - Arguments to update or create a Adocao.
     * @example
     * // Update or create a Adocao
     * const adocao = await prisma.adocao.upsert({
     *   create: {
     *     // ... data to create a Adocao
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Adocao we want to update
     *   }
     * })
     */
    upsert<T extends AdocaoUpsertArgs>(args: Prisma.SelectSubset<T, AdocaoUpsertArgs<ExtArgs>>): Prisma.Prisma__AdocaoClient<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Adocaos.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdocaoCountArgs} args - Arguments to filter Adocaos to count.
     * @example
     * // Count the number of Adocaos
     * const count = await prisma.adocao.count({
     *   where: {
     *     // ... the filter for the Adocaos we want to count
     *   }
     * })
    **/
    count<T extends AdocaoCountArgs>(args?: Prisma.Subset<T, AdocaoCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AdocaoCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Adocao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdocaoAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AdocaoAggregateArgs>(args: Prisma.Subset<T, AdocaoAggregateArgs>): Prisma.PrismaPromise<GetAdocaoAggregateType<T>>;
    /**
     * Group by Adocao.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AdocaoGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AdocaoGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AdocaoGroupByArgs['orderBy'];
    } : {
        orderBy?: AdocaoGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AdocaoGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAdocaoGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Adocao model
     */
    readonly fields: AdocaoFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Adocao.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AdocaoClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    usuario<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    animal<T extends Prisma.AnimalDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.AnimalDefaultArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Adocao model
 */
export interface AdocaoFieldRefs {
    readonly id: Prisma.FieldRef<"Adocao", 'String'>;
    readonly usuarioId: Prisma.FieldRef<"Adocao", 'String'>;
    readonly animalId: Prisma.FieldRef<"Adocao", 'String'>;
    readonly status: Prisma.FieldRef<"Adocao", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Adocao", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Adocao", 'DateTime'>;
}
/**
 * Adocao findUnique
 */
export type AdocaoFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoInclude<ExtArgs> | null;
    /**
     * Filter, which Adocao to fetch.
     */
    where: Prisma.AdocaoWhereUniqueInput;
};
/**
 * Adocao findUniqueOrThrow
 */
export type AdocaoFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoInclude<ExtArgs> | null;
    /**
     * Filter, which Adocao to fetch.
     */
    where: Prisma.AdocaoWhereUniqueInput;
};
/**
 * Adocao findFirst
 */
export type AdocaoFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoInclude<ExtArgs> | null;
    /**
     * Filter, which Adocao to fetch.
     */
    where?: Prisma.AdocaoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Adocaos to fetch.
     */
    orderBy?: Prisma.AdocaoOrderByWithRelationInput | Prisma.AdocaoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Adocaos.
     */
    cursor?: Prisma.AdocaoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Adocaos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Adocaos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Adocaos.
     */
    distinct?: Prisma.AdocaoScalarFieldEnum | Prisma.AdocaoScalarFieldEnum[];
};
/**
 * Adocao findFirstOrThrow
 */
export type AdocaoFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoInclude<ExtArgs> | null;
    /**
     * Filter, which Adocao to fetch.
     */
    where?: Prisma.AdocaoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Adocaos to fetch.
     */
    orderBy?: Prisma.AdocaoOrderByWithRelationInput | Prisma.AdocaoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Adocaos.
     */
    cursor?: Prisma.AdocaoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Adocaos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Adocaos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Adocaos.
     */
    distinct?: Prisma.AdocaoScalarFieldEnum | Prisma.AdocaoScalarFieldEnum[];
};
/**
 * Adocao findMany
 */
export type AdocaoFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoInclude<ExtArgs> | null;
    /**
     * Filter, which Adocaos to fetch.
     */
    where?: Prisma.AdocaoWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Adocaos to fetch.
     */
    orderBy?: Prisma.AdocaoOrderByWithRelationInput | Prisma.AdocaoOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Adocaos.
     */
    cursor?: Prisma.AdocaoWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Adocaos from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Adocaos.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Adocaos.
     */
    distinct?: Prisma.AdocaoScalarFieldEnum | Prisma.AdocaoScalarFieldEnum[];
};
/**
 * Adocao create
 */
export type AdocaoCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoInclude<ExtArgs> | null;
    /**
     * The data needed to create a Adocao.
     */
    data: Prisma.XOR<Prisma.AdocaoCreateInput, Prisma.AdocaoUncheckedCreateInput>;
};
/**
 * Adocao createMany
 */
export type AdocaoCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Adocaos.
     */
    data: Prisma.AdocaoCreateManyInput | Prisma.AdocaoCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Adocao createManyAndReturn
 */
export type AdocaoCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * The data used to create many Adocaos.
     */
    data: Prisma.AdocaoCreateManyInput | Prisma.AdocaoCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Adocao update
 */
export type AdocaoUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoInclude<ExtArgs> | null;
    /**
     * The data needed to update a Adocao.
     */
    data: Prisma.XOR<Prisma.AdocaoUpdateInput, Prisma.AdocaoUncheckedUpdateInput>;
    /**
     * Choose, which Adocao to update.
     */
    where: Prisma.AdocaoWhereUniqueInput;
};
/**
 * Adocao updateMany
 */
export type AdocaoUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Adocaos.
     */
    data: Prisma.XOR<Prisma.AdocaoUpdateManyMutationInput, Prisma.AdocaoUncheckedUpdateManyInput>;
    /**
     * Filter which Adocaos to update
     */
    where?: Prisma.AdocaoWhereInput;
    /**
     * Limit how many Adocaos to update.
     */
    limit?: number;
};
/**
 * Adocao updateManyAndReturn
 */
export type AdocaoUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * The data used to update Adocaos.
     */
    data: Prisma.XOR<Prisma.AdocaoUpdateManyMutationInput, Prisma.AdocaoUncheckedUpdateManyInput>;
    /**
     * Filter which Adocaos to update
     */
    where?: Prisma.AdocaoWhereInput;
    /**
     * Limit how many Adocaos to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Adocao upsert
 */
export type AdocaoUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoInclude<ExtArgs> | null;
    /**
     * The filter to search for the Adocao to update in case it exists.
     */
    where: Prisma.AdocaoWhereUniqueInput;
    /**
     * In case the Adocao found by the `where` argument doesn't exist, create a new Adocao with this data.
     */
    create: Prisma.XOR<Prisma.AdocaoCreateInput, Prisma.AdocaoUncheckedCreateInput>;
    /**
     * In case the Adocao was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AdocaoUpdateInput, Prisma.AdocaoUncheckedUpdateInput>;
};
/**
 * Adocao delete
 */
export type AdocaoDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoInclude<ExtArgs> | null;
    /**
     * Filter which Adocao to delete.
     */
    where: Prisma.AdocaoWhereUniqueInput;
};
/**
 * Adocao deleteMany
 */
export type AdocaoDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Adocaos to delete
     */
    where?: Prisma.AdocaoWhereInput;
    /**
     * Limit how many Adocaos to delete.
     */
    limit?: number;
};
/**
 * Adocao without action
 */
export type AdocaoDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Adocao
     */
    select?: Prisma.AdocaoSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Adocao
     */
    omit?: Prisma.AdocaoOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AdocaoInclude<ExtArgs> | null;
};
//# sourceMappingURL=Adocao.d.ts.map