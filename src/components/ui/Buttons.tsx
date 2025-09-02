// components/ToolBarButton.tsx
import { Button, type ButtonProps} from "@chakra-ui/react"

interface ToolBarButtonProps extends ButtonProps {
  label: string | React.ReactNode
}

export const ToolBarButton: React.FC<ToolBarButtonProps> = ({ label, ...props }) => {
  return (
    <Button
      colorScheme="blue"
      color="gray.700"
      bg="blue.100"
      px={2}
      py={1}
      borderRadius="4px"
      fontSize="sm"
      fontWeight="medium"
      minW="32px"
      h="32px"
      variant="outline"
      {...props}
    >
      {label}
    </Button>
  )
}

interface BubbleMenuButtonProps extends ButtonProps {
  label: string | React.ReactNode
  isActive?: boolean
}

export const BubbleMenuButton: React.FC<BubbleMenuButtonProps> = ({ label, isActive = false, ...props }) => {
  return (
    <Button
      colorScheme={isActive ? "blue" : "gray"}
      bg={isActive ? "blue.50" : "gray.50"}
      color={isActive ? "blue.600" : "gray.600"}
      px={2}
      py={1}
      borderRadius="4px"
      fontSize="xs"
      fontWeight="medium"
      minW="auto"
      h="28px"
      variant="ghost"
      _hover={{
        bg: isActive ? "blue.100" : "gray.100",
        color: isActive ? "blue.700" : "gray.700"
      }}
      _active={{
        bg: isActive ? "blue.200" : "gray.200"
      }}
      {...props}
    >
      {label}
    </Button>
  )
}

