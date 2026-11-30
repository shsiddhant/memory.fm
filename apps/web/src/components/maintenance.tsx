import { Text as ChakraText, Link, VStack } from '@chakra-ui/react';
import { LuExternalLink } from 'react-icons/lu';

export default function Maintenance() {
  return (
    <VStack w="" mx={{ base: 4, md: 12 }} mt="4">
      <ChakraText fontSize="xl" fontWeight={"bold"}>memory.fm is temporarily unavailable</ChakraText>
      <ChakraText textAlign="left">Thank you to everyone who has used memory.fm.</ChakraText>

      <ChakraText textAlign="left">
        In the light of the recent last.fm API{' '}
        <Link
          href='https://support.last.fm/t/api-keys-will-require-pro-from-1st-december/121030'
          target='_blank'
          rel='noopener noreferrer'
          variant={'underline'}
        >announcement
          <LuExternalLink />
        </Link>
        , memory.fm is being temporarily paused.
      </ChakraText>
      <ChakraText textAlign="left">Thank you for your patience.</ChakraText>
    </VStack>
  );
}
