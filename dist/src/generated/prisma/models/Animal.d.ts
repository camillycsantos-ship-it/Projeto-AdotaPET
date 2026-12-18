import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
/**
 * Model Animal
 *
 */
export type AnimalModel = runtime.Types.Result.DefaultSelection<Prisma.$AnimalPayload>;
export type AggregateAnimal = {
    _count: AnimalCountAggregateOutputType | null;
    _avg: AnimalAvgAggregateOutputType | null;
    _sum: AnimalSumAggregateOutputType | null;
    _min: AnimalMinAggregateOutputType | null;
    _max: AnimalMaxAggregateOutputType | null;
};
export type AnimalAvgAggregateOutputType = {
    idade: number | null;
};
export type AnimalSumAggregateOutputType = {
    idade: number | null;
};
export type AnimalMinAggregateOutputType = {
    id: string | null;
    nome: string | null;
    especie: string | null;
    idade: number | null;
    situacao: string | null;
    cover: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    userId: string | null;
};
export type AnimalMaxAggregateOutputType = {
    id: string | null;
    nome: string | null;
    especie: string | null;
    idade: number | null;
    situacao: string | null;
    cover: string | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    userId: string | null;
};
export type AnimalCountAggregateOutputType = {
    id: number;
    nome: number;
    especie: number;
    idade: number;
    situacao: number;
    cover: number;
    createdAt: number;
    updatedAt: number;
    userId: number;
    _all: number;
};
export type AnimalAvgAggregateInputType = {
    idade?: true;
};
export type AnimalSumAggregateInputType = {
    idade?: true;
};
export type AnimalMinAggregateInputType = {
    id?: true;
    nome?: true;
    especie?: true;
    idade?: true;
    situacao?: true;
    cover?: true;
    createdAt?: true;
    updatedAt?: true;
    userId?: true;
};
export type AnimalMaxAggregateInputType = {
    id?: true;
    nome?: true;
    especie?: true;
    idade?: true;
    situacao?: true;
    cover?: true;
    createdAt?: true;
    updatedAt?: true;
    userId?: true;
};
export type AnimalCountAggregateInputType = {
    id?: true;
    nome?: true;
    especie?: true;
    idade?: true;
    situacao?: true;
    cover?: true;
    createdAt?: true;
    updatedAt?: true;
    userId?: true;
    _all?: true;
};
export type AnimalAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Animal to aggregate.
     */
    where?: Prisma.AnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Animals to fetch.
     */
    orderBy?: Prisma.AnimalOrderByWithRelationInput | Prisma.AnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the start position
     */
    cursor?: Prisma.AnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Animals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Animals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Count returned Animals
    **/
    _count?: true | AnimalCountAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to average
    **/
    _avg?: AnimalAvgAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to sum
    **/
    _sum?: AnimalSumAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the minimum value
    **/
    _min?: AnimalMinAggregateInputType;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/aggregations Aggregation Docs}
     *
     * Select which fields to find the maximum value
    **/
    _max?: AnimalMaxAggregateInputType;
};
export type GetAnimalAggregateType<T extends AnimalAggregateArgs> = {
    [P in keyof T & keyof AggregateAnimal]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateAnimal[P]> : Prisma.GetScalarType<T[P], AggregateAnimal[P]>;
};
export type AnimalGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AnimalWhereInput;
    orderBy?: Prisma.AnimalOrderByWithAggregationInput | Prisma.AnimalOrderByWithAggregationInput[];
    by: Prisma.AnimalScalarFieldEnum[] | Prisma.AnimalScalarFieldEnum;
    having?: Prisma.AnimalScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: AnimalCountAggregateInputType | true;
    _avg?: AnimalAvgAggregateInputType;
    _sum?: AnimalSumAggregateInputType;
    _min?: AnimalMinAggregateInputType;
    _max?: AnimalMaxAggregateInputType;
};
export type AnimalGroupByOutputType = {
    id: string;
    nome: string;
    especie: string;
    idade: number;
    situacao: string;
    cover: string;
    createdAt: Date;
    updatedAt: Date;
    userId: string;
    _count: AnimalCountAggregateOutputType | null;
    _avg: AnimalAvgAggregateOutputType | null;
    _sum: AnimalSumAggregateOutputType | null;
    _min: AnimalMinAggregateOutputType | null;
    _max: AnimalMaxAggregateOutputType | null;
};
export type GetAnimalGroupByPayload<T extends AnimalGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<AnimalGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof AnimalGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], AnimalGroupByOutputType[P]> : Prisma.GetScalarType<T[P], AnimalGroupByOutputType[P]>;
}>>;
export type AnimalWhereInput = {
    AND?: Prisma.AnimalWhereInput | Prisma.AnimalWhereInput[];
    OR?: Prisma.AnimalWhereInput[];
    NOT?: Prisma.AnimalWhereInput | Prisma.AnimalWhereInput[];
    id?: Prisma.StringFilter<"Animal"> | string;
    nome?: Prisma.StringFilter<"Animal"> | string;
    especie?: Prisma.StringFilter<"Animal"> | string;
    idade?: Prisma.IntFilter<"Animal"> | number;
    situacao?: Prisma.StringFilter<"Animal"> | string;
    cover?: Prisma.StringFilter<"Animal"> | string;
    createdAt?: Prisma.DateTimeFilter<"Animal"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Animal"> | Date | string;
    userId?: Prisma.StringFilter<"Animal"> | string;
    adocoes?: Prisma.AdocaoListRelationFilter;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
};
export type AnimalOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    especie?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    situacao?: Prisma.SortOrder;
    cover?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    adocoes?: Prisma.AdocaoOrderByRelationAggregateInput;
    user?: Prisma.UserOrderByWithRelationInput;
};
export type AnimalWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.AnimalWhereInput | Prisma.AnimalWhereInput[];
    OR?: Prisma.AnimalWhereInput[];
    NOT?: Prisma.AnimalWhereInput | Prisma.AnimalWhereInput[];
    nome?: Prisma.StringFilter<"Animal"> | string;
    especie?: Prisma.StringFilter<"Animal"> | string;
    idade?: Prisma.IntFilter<"Animal"> | number;
    situacao?: Prisma.StringFilter<"Animal"> | string;
    cover?: Prisma.StringFilter<"Animal"> | string;
    createdAt?: Prisma.DateTimeFilter<"Animal"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Animal"> | Date | string;
    userId?: Prisma.StringFilter<"Animal"> | string;
    adocoes?: Prisma.AdocaoListRelationFilter;
    user?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
}, "id">;
export type AnimalOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    especie?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    situacao?: Prisma.SortOrder;
    cover?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    _count?: Prisma.AnimalCountOrderByAggregateInput;
    _avg?: Prisma.AnimalAvgOrderByAggregateInput;
    _max?: Prisma.AnimalMaxOrderByAggregateInput;
    _min?: Prisma.AnimalMinOrderByAggregateInput;
    _sum?: Prisma.AnimalSumOrderByAggregateInput;
};
export type AnimalScalarWhereWithAggregatesInput = {
    AND?: Prisma.AnimalScalarWhereWithAggregatesInput | Prisma.AnimalScalarWhereWithAggregatesInput[];
    OR?: Prisma.AnimalScalarWhereWithAggregatesInput[];
    NOT?: Prisma.AnimalScalarWhereWithAggregatesInput | Prisma.AnimalScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Animal"> | string;
    nome?: Prisma.StringWithAggregatesFilter<"Animal"> | string;
    especie?: Prisma.StringWithAggregatesFilter<"Animal"> | string;
    idade?: Prisma.IntWithAggregatesFilter<"Animal"> | number;
    situacao?: Prisma.StringWithAggregatesFilter<"Animal"> | string;
    cover?: Prisma.StringWithAggregatesFilter<"Animal"> | string;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Animal"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"Animal"> | Date | string;
    userId?: Prisma.StringWithAggregatesFilter<"Animal"> | string;
};
export type AnimalCreateInput = {
    id?: string;
    nome: string;
    especie: string;
    idade: number;
    situacao?: string;
    cover?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    adocoes?: Prisma.AdocaoCreateNestedManyWithoutAnimalInput;
    user?: Prisma.UserCreateNestedOneWithoutAnimaisInput;
};
export type AnimalUncheckedCreateInput = {
    id?: string;
    nome: string;
    especie: string;
    idade: number;
    situacao?: string;
    cover?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    userId?: string;
    adocoes?: Prisma.AdocaoUncheckedCreateNestedManyWithoutAnimalInput;
};
export type AnimalUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    especie?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    situacao?: Prisma.StringFieldUpdateOperationsInput | string;
    cover?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    adocoes?: Prisma.AdocaoUpdateManyWithoutAnimalNestedInput;
    user?: Prisma.UserUpdateOneRequiredWithoutAnimaisNestedInput;
};
export type AnimalUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    especie?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    situacao?: Prisma.StringFieldUpdateOperationsInput | string;
    cover?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
    adocoes?: Prisma.AdocaoUncheckedUpdateManyWithoutAnimalNestedInput;
};
export type AnimalCreateManyInput = {
    id?: string;
    nome: string;
    especie: string;
    idade: number;
    situacao?: string;
    cover?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    userId?: string;
};
export type AnimalUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    especie?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    situacao?: Prisma.StringFieldUpdateOperationsInput | string;
    cover?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type AnimalUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    especie?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    situacao?: Prisma.StringFieldUpdateOperationsInput | string;
    cover?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AnimalCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    especie?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    situacao?: Prisma.SortOrder;
    cover?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type AnimalAvgOrderByAggregateInput = {
    idade?: Prisma.SortOrder;
};
export type AnimalMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    especie?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    situacao?: Prisma.SortOrder;
    cover?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type AnimalMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    nome?: Prisma.SortOrder;
    especie?: Prisma.SortOrder;
    idade?: Prisma.SortOrder;
    situacao?: Prisma.SortOrder;
    cover?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
};
export type AnimalSumOrderByAggregateInput = {
    idade?: Prisma.SortOrder;
};
export type AnimalListRelationFilter = {
    every?: Prisma.AnimalWhereInput;
    some?: Prisma.AnimalWhereInput;
    none?: Prisma.AnimalWhereInput;
};
export type AnimalOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type AnimalScalarRelationFilter = {
    is?: Prisma.AnimalWhereInput;
    isNot?: Prisma.AnimalWhereInput;
};
export type StringFieldUpdateOperationsInput = {
    set?: string;
};
export type IntFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type DateTimeFieldUpdateOperationsInput = {
    set?: Date | string;
};
export type AnimalCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.AnimalCreateWithoutUserInput, Prisma.AnimalUncheckedCreateWithoutUserInput> | Prisma.AnimalCreateWithoutUserInput[] | Prisma.AnimalUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutUserInput | Prisma.AnimalCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.AnimalCreateManyUserInputEnvelope;
    connect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[];
};
export type AnimalUncheckedCreateNestedManyWithoutUserInput = {
    create?: Prisma.XOR<Prisma.AnimalCreateWithoutUserInput, Prisma.AnimalUncheckedCreateWithoutUserInput> | Prisma.AnimalCreateWithoutUserInput[] | Prisma.AnimalUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutUserInput | Prisma.AnimalCreateOrConnectWithoutUserInput[];
    createMany?: Prisma.AnimalCreateManyUserInputEnvelope;
    connect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[];
};
export type AnimalUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.AnimalCreateWithoutUserInput, Prisma.AnimalUncheckedCreateWithoutUserInput> | Prisma.AnimalCreateWithoutUserInput[] | Prisma.AnimalUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutUserInput | Prisma.AnimalCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.AnimalUpsertWithWhereUniqueWithoutUserInput | Prisma.AnimalUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.AnimalCreateManyUserInputEnvelope;
    set?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[];
    disconnect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[];
    delete?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[];
    connect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[];
    update?: Prisma.AnimalUpdateWithWhereUniqueWithoutUserInput | Prisma.AnimalUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.AnimalUpdateManyWithWhereWithoutUserInput | Prisma.AnimalUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.AnimalScalarWhereInput | Prisma.AnimalScalarWhereInput[];
};
export type AnimalUncheckedUpdateManyWithoutUserNestedInput = {
    create?: Prisma.XOR<Prisma.AnimalCreateWithoutUserInput, Prisma.AnimalUncheckedCreateWithoutUserInput> | Prisma.AnimalCreateWithoutUserInput[] | Prisma.AnimalUncheckedCreateWithoutUserInput[];
    connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutUserInput | Prisma.AnimalCreateOrConnectWithoutUserInput[];
    upsert?: Prisma.AnimalUpsertWithWhereUniqueWithoutUserInput | Prisma.AnimalUpsertWithWhereUniqueWithoutUserInput[];
    createMany?: Prisma.AnimalCreateManyUserInputEnvelope;
    set?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[];
    disconnect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[];
    delete?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[];
    connect?: Prisma.AnimalWhereUniqueInput | Prisma.AnimalWhereUniqueInput[];
    update?: Prisma.AnimalUpdateWithWhereUniqueWithoutUserInput | Prisma.AnimalUpdateWithWhereUniqueWithoutUserInput[];
    updateMany?: Prisma.AnimalUpdateManyWithWhereWithoutUserInput | Prisma.AnimalUpdateManyWithWhereWithoutUserInput[];
    deleteMany?: Prisma.AnimalScalarWhereInput | Prisma.AnimalScalarWhereInput[];
};
export type AnimalCreateNestedOneWithoutAdocoesInput = {
    create?: Prisma.XOR<Prisma.AnimalCreateWithoutAdocoesInput, Prisma.AnimalUncheckedCreateWithoutAdocoesInput>;
    connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutAdocoesInput;
    connect?: Prisma.AnimalWhereUniqueInput;
};
export type AnimalUpdateOneRequiredWithoutAdocoesNestedInput = {
    create?: Prisma.XOR<Prisma.AnimalCreateWithoutAdocoesInput, Prisma.AnimalUncheckedCreateWithoutAdocoesInput>;
    connectOrCreate?: Prisma.AnimalCreateOrConnectWithoutAdocoesInput;
    upsert?: Prisma.AnimalUpsertWithoutAdocoesInput;
    connect?: Prisma.AnimalWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.AnimalUpdateToOneWithWhereWithoutAdocoesInput, Prisma.AnimalUpdateWithoutAdocoesInput>, Prisma.AnimalUncheckedUpdateWithoutAdocoesInput>;
};
export type AnimalCreateWithoutUserInput = {
    id?: string;
    nome: string;
    especie: string;
    idade: number;
    situacao?: string;
    cover?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    adocoes?: Prisma.AdocaoCreateNestedManyWithoutAnimalInput;
};
export type AnimalUncheckedCreateWithoutUserInput = {
    id?: string;
    nome: string;
    especie: string;
    idade: number;
    situacao?: string;
    cover?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    adocoes?: Prisma.AdocaoUncheckedCreateNestedManyWithoutAnimalInput;
};
export type AnimalCreateOrConnectWithoutUserInput = {
    where: Prisma.AnimalWhereUniqueInput;
    create: Prisma.XOR<Prisma.AnimalCreateWithoutUserInput, Prisma.AnimalUncheckedCreateWithoutUserInput>;
};
export type AnimalCreateManyUserInputEnvelope = {
    data: Prisma.AnimalCreateManyUserInput | Prisma.AnimalCreateManyUserInput[];
    skipDuplicates?: boolean;
};
export type AnimalUpsertWithWhereUniqueWithoutUserInput = {
    where: Prisma.AnimalWhereUniqueInput;
    update: Prisma.XOR<Prisma.AnimalUpdateWithoutUserInput, Prisma.AnimalUncheckedUpdateWithoutUserInput>;
    create: Prisma.XOR<Prisma.AnimalCreateWithoutUserInput, Prisma.AnimalUncheckedCreateWithoutUserInput>;
};
export type AnimalUpdateWithWhereUniqueWithoutUserInput = {
    where: Prisma.AnimalWhereUniqueInput;
    data: Prisma.XOR<Prisma.AnimalUpdateWithoutUserInput, Prisma.AnimalUncheckedUpdateWithoutUserInput>;
};
export type AnimalUpdateManyWithWhereWithoutUserInput = {
    where: Prisma.AnimalScalarWhereInput;
    data: Prisma.XOR<Prisma.AnimalUpdateManyMutationInput, Prisma.AnimalUncheckedUpdateManyWithoutUserInput>;
};
export type AnimalScalarWhereInput = {
    AND?: Prisma.AnimalScalarWhereInput | Prisma.AnimalScalarWhereInput[];
    OR?: Prisma.AnimalScalarWhereInput[];
    NOT?: Prisma.AnimalScalarWhereInput | Prisma.AnimalScalarWhereInput[];
    id?: Prisma.StringFilter<"Animal"> | string;
    nome?: Prisma.StringFilter<"Animal"> | string;
    especie?: Prisma.StringFilter<"Animal"> | string;
    idade?: Prisma.IntFilter<"Animal"> | number;
    situacao?: Prisma.StringFilter<"Animal"> | string;
    cover?: Prisma.StringFilter<"Animal"> | string;
    createdAt?: Prisma.DateTimeFilter<"Animal"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"Animal"> | Date | string;
    userId?: Prisma.StringFilter<"Animal"> | string;
};
export type AnimalCreateWithoutAdocoesInput = {
    id?: string;
    nome: string;
    especie: string;
    idade: number;
    situacao?: string;
    cover?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    user?: Prisma.UserCreateNestedOneWithoutAnimaisInput;
};
export type AnimalUncheckedCreateWithoutAdocoesInput = {
    id?: string;
    nome: string;
    especie: string;
    idade: number;
    situacao?: string;
    cover?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    userId?: string;
};
export type AnimalCreateOrConnectWithoutAdocoesInput = {
    where: Prisma.AnimalWhereUniqueInput;
    create: Prisma.XOR<Prisma.AnimalCreateWithoutAdocoesInput, Prisma.AnimalUncheckedCreateWithoutAdocoesInput>;
};
export type AnimalUpsertWithoutAdocoesInput = {
    update: Prisma.XOR<Prisma.AnimalUpdateWithoutAdocoesInput, Prisma.AnimalUncheckedUpdateWithoutAdocoesInput>;
    create: Prisma.XOR<Prisma.AnimalCreateWithoutAdocoesInput, Prisma.AnimalUncheckedCreateWithoutAdocoesInput>;
    where?: Prisma.AnimalWhereInput;
};
export type AnimalUpdateToOneWithWhereWithoutAdocoesInput = {
    where?: Prisma.AnimalWhereInput;
    data: Prisma.XOR<Prisma.AnimalUpdateWithoutAdocoesInput, Prisma.AnimalUncheckedUpdateWithoutAdocoesInput>;
};
export type AnimalUpdateWithoutAdocoesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    especie?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    situacao?: Prisma.StringFieldUpdateOperationsInput | string;
    cover?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    user?: Prisma.UserUpdateOneRequiredWithoutAnimaisNestedInput;
};
export type AnimalUncheckedUpdateWithoutAdocoesInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    especie?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    situacao?: Prisma.StringFieldUpdateOperationsInput | string;
    cover?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    userId?: Prisma.StringFieldUpdateOperationsInput | string;
};
export type AnimalCreateManyUserInput = {
    id?: string;
    nome: string;
    especie: string;
    idade: number;
    situacao?: string;
    cover?: string;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type AnimalUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    especie?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    situacao?: Prisma.StringFieldUpdateOperationsInput | string;
    cover?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    adocoes?: Prisma.AdocaoUpdateManyWithoutAnimalNestedInput;
};
export type AnimalUncheckedUpdateWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    especie?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    situacao?: Prisma.StringFieldUpdateOperationsInput | string;
    cover?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    adocoes?: Prisma.AdocaoUncheckedUpdateManyWithoutAnimalNestedInput;
};
export type AnimalUncheckedUpdateManyWithoutUserInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    nome?: Prisma.StringFieldUpdateOperationsInput | string;
    especie?: Prisma.StringFieldUpdateOperationsInput | string;
    idade?: Prisma.IntFieldUpdateOperationsInput | number;
    situacao?: Prisma.StringFieldUpdateOperationsInput | string;
    cover?: Prisma.StringFieldUpdateOperationsInput | string;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
/**
 * Count Type AnimalCountOutputType
 */
export type AnimalCountOutputType = {
    adocoes: number;
};
export type AnimalCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    adocoes?: boolean | AnimalCountOutputTypeCountAdocoesArgs;
};
/**
 * AnimalCountOutputType without action
 */
export type AnimalCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the AnimalCountOutputType
     */
    select?: Prisma.AnimalCountOutputTypeSelect<ExtArgs> | null;
};
/**
 * AnimalCountOutputType without action
 */
export type AnimalCountOutputTypeCountAdocoesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.AdocaoWhereInput;
};
export type AnimalSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    especie?: boolean;
    idade?: boolean;
    situacao?: boolean;
    cover?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    userId?: boolean;
    adocoes?: boolean | Prisma.Animal$adocoesArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    _count?: boolean | Prisma.AnimalCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["animal"]>;
export type AnimalSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    especie?: boolean;
    idade?: boolean;
    situacao?: boolean;
    cover?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    userId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["animal"]>;
export type AnimalSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    nome?: boolean;
    especie?: boolean;
    idade?: boolean;
    situacao?: boolean;
    cover?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    userId?: boolean;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["animal"]>;
export type AnimalSelectScalar = {
    id?: boolean;
    nome?: boolean;
    especie?: boolean;
    idade?: boolean;
    situacao?: boolean;
    cover?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    userId?: boolean;
};
export type AnimalOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "nome" | "especie" | "idade" | "situacao" | "cover" | "createdAt" | "updatedAt" | "userId", ExtArgs["result"]["animal"]>;
export type AnimalInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    adocoes?: boolean | Prisma.Animal$adocoesArgs<ExtArgs>;
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    _count?: boolean | Prisma.AnimalCountOutputTypeDefaultArgs<ExtArgs>;
};
export type AnimalIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type AnimalIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    user?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
};
export type $AnimalPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Animal";
    objects: {
        adocoes: Prisma.$AdocaoPayload<ExtArgs>[];
        user: Prisma.$UserPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        nome: string;
        especie: string;
        idade: number;
        situacao: string;
        cover: string;
        createdAt: Date;
        updatedAt: Date;
        userId: string;
    }, ExtArgs["result"]["animal"]>;
    composites: {};
};
export type AnimalGetPayload<S extends boolean | null | undefined | AnimalDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$AnimalPayload, S>;
export type AnimalCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<AnimalFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: AnimalCountAggregateInputType | true;
};
export interface AnimalDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Animal'];
        meta: {
            name: 'Animal';
        };
    };
    /**
     * Find zero or one Animal that matches the filter.
     * @param {AnimalFindUniqueArgs} args - Arguments to find a Animal
     * @example
     * // Get one Animal
     * const animal = await prisma.animal.findUnique({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUnique<T extends AnimalFindUniqueArgs>(args: Prisma.SelectSubset<T, AnimalFindUniqueArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find one Animal that matches the filter or throw an error with `error.code='P2025'`
     * if no matches were found.
     * @param {AnimalFindUniqueOrThrowArgs} args - Arguments to find a Animal
     * @example
     * // Get one Animal
     * const animal = await prisma.animal.findUniqueOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findUniqueOrThrow<T extends AnimalFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, AnimalFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Animal that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnimalFindFirstArgs} args - Arguments to find a Animal
     * @example
     * // Get one Animal
     * const animal = await prisma.animal.findFirst({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirst<T extends AnimalFindFirstArgs>(args?: Prisma.SelectSubset<T, AnimalFindFirstArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    /**
     * Find the first Animal that matches the filter or
     * throw `PrismaKnownClientError` with `P2025` code if no matches were found.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnimalFindFirstOrThrowArgs} args - Arguments to find a Animal
     * @example
     * // Get one Animal
     * const animal = await prisma.animal.findFirstOrThrow({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     */
    findFirstOrThrow<T extends AnimalFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, AnimalFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Find zero or more Animals that matches the filter.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnimalFindManyArgs} args - Arguments to filter and select certain fields only.
     * @example
     * // Get all Animals
     * const animals = await prisma.animal.findMany()
     *
     * // Get first 10 Animals
     * const animals = await prisma.animal.findMany({ take: 10 })
     *
     * // Only select the `id`
     * const animalWithIdOnly = await prisma.animal.findMany({ select: { id: true } })
     *
     */
    findMany<T extends AnimalFindManyArgs>(args?: Prisma.SelectSubset<T, AnimalFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    /**
     * Create a Animal.
     * @param {AnimalCreateArgs} args - Arguments to create a Animal.
     * @example
     * // Create one Animal
     * const Animal = await prisma.animal.create({
     *   data: {
     *     // ... data to create a Animal
     *   }
     * })
     *
     */
    create<T extends AnimalCreateArgs>(args: Prisma.SelectSubset<T, AnimalCreateArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Create many Animals.
     * @param {AnimalCreateManyArgs} args - Arguments to create many Animals.
     * @example
     * // Create many Animals
     * const animal = await prisma.animal.createMany({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     */
    createMany<T extends AnimalCreateManyArgs>(args?: Prisma.SelectSubset<T, AnimalCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Create many Animals and returns the data saved in the database.
     * @param {AnimalCreateManyAndReturnArgs} args - Arguments to create many Animals.
     * @example
     * // Create many Animals
     * const animal = await prisma.animal.createManyAndReturn({
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Create many Animals and only return the `id`
     * const animalWithIdOnly = await prisma.animal.createManyAndReturn({
     *   select: { id: true },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     *
     */
    createManyAndReturn<T extends AnimalCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, AnimalCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    /**
     * Delete a Animal.
     * @param {AnimalDeleteArgs} args - Arguments to delete one Animal.
     * @example
     * // Delete one Animal
     * const Animal = await prisma.animal.delete({
     *   where: {
     *     // ... filter to delete one Animal
     *   }
     * })
     *
     */
    delete<T extends AnimalDeleteArgs>(args: Prisma.SelectSubset<T, AnimalDeleteArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Update one Animal.
     * @param {AnimalUpdateArgs} args - Arguments to update one Animal.
     * @example
     * // Update one Animal
     * const animal = await prisma.animal.update({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    update<T extends AnimalUpdateArgs>(args: Prisma.SelectSubset<T, AnimalUpdateArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Delete zero or more Animals.
     * @param {AnimalDeleteManyArgs} args - Arguments to filter Animals to delete.
     * @example
     * // Delete a few Animals
     * const { count } = await prisma.animal.deleteMany({
     *   where: {
     *     // ... provide filter here
     *   }
     * })
     *
     */
    deleteMany<T extends AnimalDeleteManyArgs>(args?: Prisma.SelectSubset<T, AnimalDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Animals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnimalUpdateManyArgs} args - Arguments to update one or more rows.
     * @example
     * // Update many Animals
     * const animal = await prisma.animal.updateMany({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: {
     *     // ... provide data here
     *   }
     * })
     *
     */
    updateMany<T extends AnimalUpdateManyArgs>(args: Prisma.SelectSubset<T, AnimalUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    /**
     * Update zero or more Animals and returns the data updated in the database.
     * @param {AnimalUpdateManyAndReturnArgs} args - Arguments to update many Animals.
     * @example
     * // Update many Animals
     * const animal = await prisma.animal.updateManyAndReturn({
     *   where: {
     *     // ... provide filter here
     *   },
     *   data: [
     *     // ... provide data here
     *   ]
     * })
     *
     * // Update zero or more Animals and only return the `id`
     * const animalWithIdOnly = await prisma.animal.updateManyAndReturn({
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
    updateManyAndReturn<T extends AnimalUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, AnimalUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    /**
     * Create or update one Animal.
     * @param {AnimalUpsertArgs} args - Arguments to update or create a Animal.
     * @example
     * // Update or create a Animal
     * const animal = await prisma.animal.upsert({
     *   create: {
     *     // ... data to create a Animal
     *   },
     *   update: {
     *     // ... in case it already exists, update
     *   },
     *   where: {
     *     // ... the filter for the Animal we want to update
     *   }
     * })
     */
    upsert<T extends AnimalUpsertArgs>(args: Prisma.SelectSubset<T, AnimalUpsertArgs<ExtArgs>>): Prisma.Prisma__AnimalClient<runtime.Types.Result.GetResult<Prisma.$AnimalPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    /**
     * Count the number of Animals.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnimalCountArgs} args - Arguments to filter Animals to count.
     * @example
     * // Count the number of Animals
     * const count = await prisma.animal.count({
     *   where: {
     *     // ... the filter for the Animals we want to count
     *   }
     * })
    **/
    count<T extends AnimalCountArgs>(args?: Prisma.Subset<T, AnimalCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], AnimalCountAggregateOutputType> : number>;
    /**
     * Allows you to perform aggregations operations on a Animal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnimalAggregateArgs} args - Select which aggregations you would like to apply and on what fields.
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
    aggregate<T extends AnimalAggregateArgs>(args: Prisma.Subset<T, AnimalAggregateArgs>): Prisma.PrismaPromise<GetAnimalAggregateType<T>>;
    /**
     * Group by Animal.
     * Note, that providing `undefined` is treated as the value not being there.
     * Read more here: https://pris.ly/d/null-undefined
     * @param {AnimalGroupByArgs} args - Group by arguments.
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
    groupBy<T extends AnimalGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: AnimalGroupByArgs['orderBy'];
    } : {
        orderBy?: AnimalGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, AnimalGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetAnimalGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    /**
     * Fields of the Animal model
     */
    readonly fields: AnimalFieldRefs;
}
/**
 * The delegate class that acts as a "Promise-like" for Animal.
 * Why is this prefixed with `Prisma__`?
 * Because we want to prevent naming conflicts as mentioned in
 * https://github.com/prisma/prisma-client-js/issues/707
 */
export interface Prisma__AnimalClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    adocoes<T extends Prisma.Animal$adocoesArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.Animal$adocoesArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$AdocaoPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    user<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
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
 * Fields of the Animal model
 */
export interface AnimalFieldRefs {
    readonly id: Prisma.FieldRef<"Animal", 'String'>;
    readonly nome: Prisma.FieldRef<"Animal", 'String'>;
    readonly especie: Prisma.FieldRef<"Animal", 'String'>;
    readonly idade: Prisma.FieldRef<"Animal", 'Int'>;
    readonly situacao: Prisma.FieldRef<"Animal", 'String'>;
    readonly cover: Prisma.FieldRef<"Animal", 'String'>;
    readonly createdAt: Prisma.FieldRef<"Animal", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"Animal", 'DateTime'>;
    readonly userId: Prisma.FieldRef<"Animal", 'String'>;
}
/**
 * Animal findUnique
 */
export type AnimalFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalInclude<ExtArgs> | null;
    /**
     * Filter, which Animal to fetch.
     */
    where: Prisma.AnimalWhereUniqueInput;
};
/**
 * Animal findUniqueOrThrow
 */
export type AnimalFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalInclude<ExtArgs> | null;
    /**
     * Filter, which Animal to fetch.
     */
    where: Prisma.AnimalWhereUniqueInput;
};
/**
 * Animal findFirst
 */
export type AnimalFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalInclude<ExtArgs> | null;
    /**
     * Filter, which Animal to fetch.
     */
    where?: Prisma.AnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Animals to fetch.
     */
    orderBy?: Prisma.AnimalOrderByWithRelationInput | Prisma.AnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Animals.
     */
    cursor?: Prisma.AnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Animals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Animals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Animals.
     */
    distinct?: Prisma.AnimalScalarFieldEnum | Prisma.AnimalScalarFieldEnum[];
};
/**
 * Animal findFirstOrThrow
 */
export type AnimalFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalInclude<ExtArgs> | null;
    /**
     * Filter, which Animal to fetch.
     */
    where?: Prisma.AnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Animals to fetch.
     */
    orderBy?: Prisma.AnimalOrderByWithRelationInput | Prisma.AnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for searching for Animals.
     */
    cursor?: Prisma.AnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Animals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Animals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Animals.
     */
    distinct?: Prisma.AnimalScalarFieldEnum | Prisma.AnimalScalarFieldEnum[];
};
/**
 * Animal findMany
 */
export type AnimalFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalInclude<ExtArgs> | null;
    /**
     * Filter, which Animals to fetch.
     */
    where?: Prisma.AnimalWhereInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/sorting Sorting Docs}
     *
     * Determine the order of Animals to fetch.
     */
    orderBy?: Prisma.AnimalOrderByWithRelationInput | Prisma.AnimalOrderByWithRelationInput[];
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination#cursor-based-pagination Cursor Docs}
     *
     * Sets the position for listing Animals.
     */
    cursor?: Prisma.AnimalWhereUniqueInput;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Take `±n` Animals from the position of the cursor.
     */
    take?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/pagination Pagination Docs}
     *
     * Skip the first `n` Animals.
     */
    skip?: number;
    /**
     * {@link https://www.prisma.io/docs/concepts/components/prisma-client/distinct Distinct Docs}
     *
     * Filter by unique combinations of Animals.
     */
    distinct?: Prisma.AnimalScalarFieldEnum | Prisma.AnimalScalarFieldEnum[];
};
/**
 * Animal create
 */
export type AnimalCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalInclude<ExtArgs> | null;
    /**
     * The data needed to create a Animal.
     */
    data: Prisma.XOR<Prisma.AnimalCreateInput, Prisma.AnimalUncheckedCreateInput>;
};
/**
 * Animal createMany
 */
export type AnimalCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to create many Animals.
     */
    data: Prisma.AnimalCreateManyInput | Prisma.AnimalCreateManyInput[];
    skipDuplicates?: boolean;
};
/**
 * Animal createManyAndReturn
 */
export type AnimalCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelectCreateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * The data used to create many Animals.
     */
    data: Prisma.AnimalCreateManyInput | Prisma.AnimalCreateManyInput[];
    skipDuplicates?: boolean;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalIncludeCreateManyAndReturn<ExtArgs> | null;
};
/**
 * Animal update
 */
export type AnimalUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalInclude<ExtArgs> | null;
    /**
     * The data needed to update a Animal.
     */
    data: Prisma.XOR<Prisma.AnimalUpdateInput, Prisma.AnimalUncheckedUpdateInput>;
    /**
     * Choose, which Animal to update.
     */
    where: Prisma.AnimalWhereUniqueInput;
};
/**
 * Animal updateMany
 */
export type AnimalUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * The data used to update Animals.
     */
    data: Prisma.XOR<Prisma.AnimalUpdateManyMutationInput, Prisma.AnimalUncheckedUpdateManyInput>;
    /**
     * Filter which Animals to update
     */
    where?: Prisma.AnimalWhereInput;
    /**
     * Limit how many Animals to update.
     */
    limit?: number;
};
/**
 * Animal updateManyAndReturn
 */
export type AnimalUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelectUpdateManyAndReturn<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * The data used to update Animals.
     */
    data: Prisma.XOR<Prisma.AnimalUpdateManyMutationInput, Prisma.AnimalUncheckedUpdateManyInput>;
    /**
     * Filter which Animals to update
     */
    where?: Prisma.AnimalWhereInput;
    /**
     * Limit how many Animals to update.
     */
    limit?: number;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalIncludeUpdateManyAndReturn<ExtArgs> | null;
};
/**
 * Animal upsert
 */
export type AnimalUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalInclude<ExtArgs> | null;
    /**
     * The filter to search for the Animal to update in case it exists.
     */
    where: Prisma.AnimalWhereUniqueInput;
    /**
     * In case the Animal found by the `where` argument doesn't exist, create a new Animal with this data.
     */
    create: Prisma.XOR<Prisma.AnimalCreateInput, Prisma.AnimalUncheckedCreateInput>;
    /**
     * In case the Animal was found with the provided `where` argument, update it with this data.
     */
    update: Prisma.XOR<Prisma.AnimalUpdateInput, Prisma.AnimalUncheckedUpdateInput>;
};
/**
 * Animal delete
 */
export type AnimalDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalInclude<ExtArgs> | null;
    /**
     * Filter which Animal to delete.
     */
    where: Prisma.AnimalWhereUniqueInput;
};
/**
 * Animal deleteMany
 */
export type AnimalDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Filter which Animals to delete
     */
    where?: Prisma.AnimalWhereInput;
    /**
     * Limit how many Animals to delete.
     */
    limit?: number;
};
/**
 * Animal.adocoes
 */
export type Animal$adocoesArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
    where?: Prisma.AdocaoWhereInput;
    orderBy?: Prisma.AdocaoOrderByWithRelationInput | Prisma.AdocaoOrderByWithRelationInput[];
    cursor?: Prisma.AdocaoWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.AdocaoScalarFieldEnum | Prisma.AdocaoScalarFieldEnum[];
};
/**
 * Animal without action
 */
export type AnimalDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    /**
     * Select specific fields to fetch from the Animal
     */
    select?: Prisma.AnimalSelect<ExtArgs> | null;
    /**
     * Omit specific fields from the Animal
     */
    omit?: Prisma.AnimalOmit<ExtArgs> | null;
    /**
     * Choose, which related nodes to fetch as well
     */
    include?: Prisma.AnimalInclude<ExtArgs> | null;
};
//# sourceMappingURL=Animal.d.ts.map