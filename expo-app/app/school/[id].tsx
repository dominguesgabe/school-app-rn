import { api } from "@/api";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
} from "@/components/ui/form-control";
import { Input, InputField } from "@/components/ui/input";
import { SkeletonText } from "@/components/ui/skeleton";
import { Text } from "@/components/ui/text";
import { useSchool } from "@/hooks/useSchool";
import { useMutation } from "@tanstack/react-query";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import { FormEvent, useEffect, useState } from "react";
import { View } from "react-native";

interface CreateSchoolProps {
  name: string;
  address: string;
}

export default function SchoolForm() {
  const { id } = useLocalSearchParams();

  const router = useRouter();
  const [formData, setFormData] = useState<CreateSchoolProps>({
    name: "",
    address: "",
  });

  const { data: school, isLoading, isSuccess } = useSchool(id as string);

  useEffect(() => {
    if (school && isSuccess) {
      setFormData({
        name: school.name,
        address: school.address,
      });
    }
  }, [school, isSuccess]);

  async function mutationFn(data: CreateSchoolProps) {
    const response = await api.patch(`/schools/${id}`, data);
    return response.data;
  }

  const { mutate: onSubmit, isPending } = useMutation({
    mutationFn,
    onSuccess: () => {
      router.navigate("/(tabs)");
    },
  });

  function handleSubmit() {
    if (formData.name.length < 1) {
      return;
    }
    if (formData.address.length < 1) {
      return;
    }
    onSubmit(formData);
  }

  return isLoading ? (
    <SkeletonText _lines={4} className="h-16 w-full p-2" />
  ) : (
    <>
      <Box className="p-2">
        <Text className="text-lg font-bold text-black dark:text-white">
          Editar escola
        </Text>

        <View>
          <FormControl>
            <Input className="my-2" size="md">
              <InputField
                placeholder="Nome da escola"
                value={formData?.name}
                onChangeText={(text) =>
                  setFormData((prevValue) => ({
                    ...prevValue,
                    name: text,
                  }))
                }
              />
            </Input>
            <FormControlError>
              <FormControlErrorText className="text-red-500">
                O nome não pode ser nulo.
              </FormControlErrorText>
            </FormControlError>
          </FormControl>
          <FormControl>
            <Input className="my-2" size="md">
              <InputField
                placeholder="Endereço da escola"
                value={formData?.address}
                onChangeText={(text) =>
                  setFormData((prevValue) => ({
                    ...prevValue,
                    address: text,
                  }))
                }
              />
            </Input>
            <FormControlError>
              <FormControlErrorText className="text-red-500">
                O nome não pode ser nulo.
              </FormControlErrorText>
            </FormControlError>
          </FormControl>
          <Button onPress={() => handleSubmit()} disabled={isPending}>
            <ButtonText>Confirmar</ButtonText>
          </Button>
        </View>
      </Box>
    </>
  );
}
