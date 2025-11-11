import { api } from "@/api";
import { Box } from "@/components/ui/box";
import { Button } from "@/components/ui/button";
import {
  FormControl,
  FormControlError,
  FormControlErrorText,
} from "@/components/ui/form-control";
import { Input, InputField } from "@/components/ui/input";
import { Text } from "@/components/ui/text";
import { useMutation } from "@tanstack/react-query";
import { Stack, useRouter } from "expo-router";
import { FormEvent, useState } from "react";
import { View } from "react-native";

interface CreateSchoolProps {
  name: string;
  address: string;
}

export default function New() {
  const router = useRouter();
  const [formData, setFormData] = useState<CreateSchoolProps>({
    name: "",
    address: "",
  });

  async function mutationFn(data: CreateSchoolProps) {
    const response = await api.post("/schools", data);
    return response.data;
  }

  const { mutate: onSubmit } = useMutation({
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
  return (
    <>
      {/* <View className="flex-1 items-center justify-center p-5"> */}

      <Box className="p-2">
        <Text className="text-lg font-bold">
          Adicione uma nova escola ao sistema
        </Text>

        <form>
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
          <Button onPress={() => handleSubmit()}>Confirmar</Button>
        </form>
      </Box>
      {/* </View> */}
    </>
  );
}
