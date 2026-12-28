import { useEffect, useState } from "react";
import { Box, Flex, Link, Skeleton, Stack, Text } from "@chakra-ui/react";
import { ArrowForwardIcon } from "@chakra-ui/icons";
import Section, { Reveal } from "./Section";
import { profile } from "../content/profile";

interface Article {
  title: string;
  link: string;
  date: string;
}

const ArticleRow = ({ article }: { article: Article }) => (
  <Link
    href={article.link}
    isExternal
    display="block"
    color="inherit"
    _hover={{ color: "inherit" }}
    data-group
    borderBottom="1px solid"
    borderColor="ink.800"
  >
    <Flex
      py={5}
      gap={{ base: 1, md: 8 }}
      direction={{ base: "column", md: "row" }}
      align={{ base: "flex-start", md: "baseline" }}
    >
      <Text
        fontFamily="mono"
        fontSize="xs"
        color="ink.500"
        w={{ md: "150px" }}
        flexShrink={0}
        letterSpacing="0.02em"
      >
        {article.date}
      </Text>
      <Text
        flex={1}
        color="ink.50"
        fontWeight={500}
        transition="color 0.15s"
        _groupHover={{ color: "brand.300" }}
      >
        {article.title}
      </Text>
      <ArrowForwardIcon
        display={{ base: "none", md: "block" }}
        color="ink.500"
        transform="rotate(-45deg)"
        transition="transform 0.15s, color 0.15s"
        _groupHover={{ color: "brand.300", transform: "rotate(-45deg) translateX(3px)" }}
      />
    </Flex>
  </Link>
);

export default function Writing() {
  const [articles, setArticles] = useState<Article[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchArticles = async () => {
      try {
        const response = await fetch("/api/medium");
        const data = await response.json();
        if (response.ok) {
          setArticles(data.articles || []);
        } else {
          setError(data.error || "Failed to fetch articles");
        }
      } catch (err) {
        setError("Failed to fetch articles");
        console.error("Error fetching Medium articles:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchArticles();
  }, []);

  return (
    <Section id="writing" index="04" title="Writing">
      <Box borderTop="1px solid" borderColor="ink.800">
        {loading && (
          <Stack spacing={0}>
            {[0, 1, 2].map((i) => (
              <Box key={i} py={5} borderBottom="1px solid" borderColor="ink.800">
                <Skeleton h="18px" w={`${80 - i * 12}%`} startColor="ink.850" endColor="ink.800" />
              </Box>
            ))}
          </Stack>
        )}

        {!loading && articles.length > 0 && (
          <Reveal>
            {articles.map((article) => (
              <ArticleRow key={article.link || article.title} article={article} />
            ))}
          </Reveal>
        )}

        {!loading && (error || articles.length === 0) && (
          <Text py={5} color="ink.400" fontSize="sm">
            Articles couldn't be loaded right now.
          </Text>
        )}
      </Box>

      <Link
        href={profile.mediumUrl}
        isExternal
        display="inline-flex"
        alignItems="center"
        gap={1.5}
        mt={6}
        fontSize="sm"
        fontWeight={500}
      >
        All posts on Medium <ArrowForwardIcon />
      </Link>
    </Section>
  );
}
