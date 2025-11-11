import { TableNative } from "@/components/classes/TableNative";
import { TableWeb } from "@/components/classes/TableWeb";
import { Box } from "@/components/ui/box";
import { Button, ButtonText } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { SkeletonText } from "@/components/ui/skeleton";
import { useClass } from "@/hooks/useClass";
import { Link } from "expo-router";
import { PlusCircleIcon } from "lucide-react-native";
import { Platform } from "react-native";

export default function ClassScreen() {
  const { data: classes, isLoading } = useClass();

  return isLoading ? (
    <SkeletonText className="h-16 w-full p-2" _lines={12} />
  ) : (
    <Box className="p-2 gap-4">
      <Link href="/class/new" asChild>
        <Button className="w-48 self-end">
          <ButtonText>Nova Turma</ButtonText>
          <Icon as={PlusCircleIcon} className="text-white dark:text-black" />
        </Button>
      </Link>
      {Platform.OS === "web" ? (
        <TableWeb classes={classes} />
      ) : (
        <TableNative classes={classes} />
      )}
    </Box>
  );
}
