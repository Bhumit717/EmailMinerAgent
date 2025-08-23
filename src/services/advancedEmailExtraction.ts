// Advanced email extraction service with deep crawling and enhanced features
import { EmailExtractionService, SerperResult, EmailExtractionResult } from './emailExtraction';

export class AdvancedEmailExtractionService extends EmailExtractionService {
  
  /**
   * Advanced proxy services with more options for better reliability
   */
  private static getAdvancedProxyServices(url: string) {
    return [
      {
        url: `https://api.allorigins.win/get?url=${encodeURIComponent(url)}`,
        type: 'allorigins',
        timeout: 15000,
        headers: { 'Accept': 'application/json' }
      },
      {
        url: `https://corsproxy.io/?${encodeURIComponent(url)}`,
        type: 'corsproxy',
        timeout: 12000,
        headers: { 'Accept': 'text/html,application/json,*/*' }
      },
      {
        url: `https://api.codetabs.com/v1/proxy?quest=${encodeURIComponent(url)}`,
        type: 'codetabs',
        timeout: 10000,
        headers: { 'Accept': 'text/html,*/*' }
      },
      {
        url: `https://thingproxy.freeboard.io/fetch/${encodeURIComponent(url)}`,
        type: 'thingproxy',
        timeout: 10000,
        headers: { 'Accept': 'text/html,*/*' }
      },
      {
        url: `https://cors-proxy.htmldriven.com/?url=${encodeURIComponent(url)}`,
        type: 'htmldriven',
        timeout: 8000,
        headers: { 'Accept': 'text/html,*/*' }
      },
      {
        url: `https://proxy.cors.sh/${url}`,
        type: 'corssh',
        timeout: 8000,
        headers: { 'Accept': 'text/html,*/*' }
      }
    ];
  }

  /**
   * Extract additional page URLs from webpage content for deep crawling
   */
  private static extractPageLinks(content: string, baseUrl: string): string[] {
    const links: string[] = [];
    const linkPatterns = [
      /href=["']([^"']*(?:contact|about|team|staff|directory)[^"']*)["']/gi,
      /href=["']([^"']*(?:email|mail)[^"']*)["']/gi,
      /href=["']([^"']*\.(?:html|php|asp)[^"']*)["']/gi
    ];

    try {
      const domain = new URL(baseUrl).hostname;
      
      linkPatterns.forEach(pattern => {
        let match;
        while ((match = pattern.exec(content)) !== null) {
          let link = match[1];
          
          // Convert relative URLs to absolute
          if (link.startsWith('/')) {
            link = `https://${domain}${link}`;
          } else if (link.startsWith('./')) {
            link = baseUrl + link.substring(1);
          } else if (!link.startsWith('http')) {
            link = `${baseUrl}/${link}`;
          }
          
          // Only include links from the same domain
          try {
            const linkDomain = new URL(link).hostname;
            if (linkDomain === domain && links.length < 10) { // Limit to 10 additional pages
              links.push(link);
            }
          } catch (e) {
            // Invalid URL, skip
          }
        }
      });
    } catch (e) {
      console.warn('Error extracting page links:', e);
    }

    return [...new Set(links)]; // Remove duplicates
  }

  /**
   * Enhanced URL fetching with deep crawling
   */
  static async extractEmailsFromUrlDeep(url: string): Promise<string[]> {
    const allEmails: string[] = [];
    const visitedUrls = new Set<string>();
    
    // Function to process a single URL
    const processUrl = async (targetUrl: string, depth: number = 0): Promise<string[]> => {
      if (visitedUrls.has(targetUrl) || depth > 2) { // Limit depth to avoid infinite crawling
        return [];
      }
      
      visitedUrls.add(targetUrl);
      console.log(`🌐 Deep crawling (depth ${depth}): ${targetUrl}`);
      
      const proxyServices = this.getAdvancedProxyServices(targetUrl);
      
      for (let i = 0; i < proxyServices.length; i++) {
        const proxy = proxyServices[i];
        let retryCount = 0;
        const maxRetries = 3; // More retries for better success
        
        while (retryCount <= maxRetries) {
          try {
            console.log(`🔄 Attempt ${retryCount + 1}/${maxRetries + 1}: Fetching ${targetUrl} using ${proxy.type}`);
            
            const controller = new AbortController();
            const timeoutId = setTimeout(() => {
              controller.abort();
              console.warn(`⏰ Timeout after ${proxy.timeout}ms for ${targetUrl} using ${proxy.type}`);
            }, proxy.timeout);
            
            const response = await fetch(proxy.url, {
              method: 'GET',
              headers: {
                ...proxy.headers,
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
                'Referer': 'https://google.com',
                'X-Requested-With': 'XMLHttpRequest',
              },
              signal: controller.signal,
            });
            
            clearTimeout(timeoutId);

            if (!response.ok) {
              console.warn(`❌ ${proxy.type} responded with ${response.status} for ${targetUrl}`);
              if (response.status === 429 && retryCount < maxRetries) {
                console.log(`⏳ Rate limited, waiting ${(retryCount + 1) * 2}s before retry...`);
                await new Promise(resolve => setTimeout(resolve, (retryCount + 1) * 2000));
                retryCount++;
                continue;
              }
              break;
            }

            let content = '';
            const contentType = response.headers.get('content-type') || '';
            
            if (proxy.type === 'allorigins' || contentType.includes('application/json')) {
              try {
                const data = await response.json();
                content = data.contents || data.data || data.body || '';
              } catch (e) {
                console.warn(`📄 JSON parse failed for ${proxy.type}, trying as text`);
                content = await response.text();
              }
            } else {
              content = await response.text();
            }
            
            if (!content || content.length < 50) {
              console.warn(`⚠️ Minimal content from ${proxy.type} for ${targetUrl} (${content.length} chars)`);
              if (retryCount < maxRetries) {
                retryCount++;
                await new Promise(resolve => setTimeout(resolve, 1000));
                continue;
              }
              break;
            }
            
            // Extract emails from current page
            const emails = this.extractEmailsFromText(content);
            console.log(`✅ Extracted ${emails.length} emails from ${targetUrl} using ${proxy.type} (${content.length} chars)`);
            
            // If this is depth 0 or 1, look for additional pages to crawl
            if (depth < 2 && content.length > 1000) {
              const additionalLinks = this.extractPageLinks(content, targetUrl);
              console.log(`🔗 Found ${additionalLinks.length} additional links to crawl from ${targetUrl}`);
              
              // Crawl additional pages (limit to 3 to avoid too many requests)
              const linkPromises = additionalLinks.slice(0, 3).map(link => 
                processUrl(link, depth + 1).catch(err => {
                  console.warn(`Failed to crawl ${link}:`, err);
                  return [];
                })
              );
              
              const linkResults = await Promise.all(linkPromises);
              linkResults.forEach(linkEmails => emails.push(...linkEmails));
            }
            
            return emails;
            
          } catch (error) {
            const errorMsg = error instanceof Error ? error.message : 'Unknown error';
            console.warn(`❌ ${proxy.type} error for ${targetUrl} (attempt ${retryCount + 1}):`, errorMsg);
            
            if (errorMsg.includes('aborted') || errorMsg.includes('timeout')) {
              console.log(`⏰ Request timed out, trying next proxy...`);
              break;
            }
            
            if (retryCount < maxRetries) {
              retryCount++;
              console.log(`🔄 Retrying in ${retryCount}s...`);
              await new Promise(resolve => setTimeout(resolve, retryCount * 1000));
            } else {
              break;
            }
          }
        }
      }
      
      console.error(`💥 All proxies failed for ${targetUrl} after retries`);
      return [];
    };

    // Start the deep crawling process
    const emails = await processUrl(url, 0);
    return [...new Set(emails)]; // Remove duplicates
  }

  /**
   * Comprehensive email extraction with all advanced features
   */
  static async extractEmailsForCompanyAdvanced(companyName: string): Promise<EmailExtractionResult> {
    const abortController = new AbortController();
    
    try {
      return await this.withTimeout(
        this._extractEmailsForCompanyAdvancedInternal(companyName, abortController),
        10000, // 10 seconds timeout for advanced extraction
        abortController
      );
    } catch (error) {
      if (error instanceof Error && error.message === 'Operation timed out') {
        console.log(`Company ${companyName} timed out after 10 seconds`);
        return {
          success: false,
          emails: [],
          visitedWebsites: [],
          error: 'Timed out after 10 seconds',
        };
      }
      throw error;
    }
  }

  /**
   * Internal advanced extraction logic
   */
  private static async _extractEmailsForCompanyAdvancedInternal(
    companyName: string, 
    abortController: AbortController
  ): Promise<EmailExtractionResult> {
    try {
      console.log(`🚀 Starting ADVANCED email extraction for: ${companyName}`);
      
      // Step 1: Search for the company with comprehensive queries
      const searchResults = await this.searchCompany(companyName);
      console.log(`📊 Advanced search results for ${companyName}:`, searchResults.length, 'results found');
      
      if (searchResults.length === 0) {
        console.log(`❌ No search results found for ${companyName}`);
        return {
          success: true,
          emails: [],
          visitedWebsites: [],
        };
      }

      console.log(`✅ Found ${searchResults.length} search results for ${companyName}`);

      // Step 2: Advanced email extraction with deep crawling
      const allEmails: string[] = [];
      const visitedWebsites: string[] = [];
      
      // Process up to 20 URLs with deep crawling (more comprehensive)
      const urlsToProcess = searchResults.slice(0, Math.min(20, searchResults.length));
      console.log(`🌐 Will attempt DEEP CRAWLING of ${urlsToProcess.length} websites for ${companyName}`);
      
      // Process URLs in batches to avoid overwhelming the system
      const batchSize = 5;
      for (let i = 0; i < urlsToProcess.length; i += batchSize) {
        const batch = urlsToProcess.slice(i, i + batchSize);
        console.log(`🔄 Processing batch ${Math.floor(i/batchSize) + 1}/${Math.ceil(urlsToProcess.length/batchSize)}`);
        
        const batchPromises = batch.map(async (result) => {
          try {
            if (abortController.signal.aborted) {
              throw new Error('Operation aborted');
            }
            
            // Use deep crawling for better email extraction
            const emails = await this.extractEmailsFromUrlDeep(result.link);
            visitedWebsites.push(result.link);
            console.log(`✅ Successfully deep crawled: ${result.link} - Found ${emails.length} emails`);
            return emails;
          } catch (error) {
            console.error(`❌ Error processing ${result.link}:`, error);
            visitedWebsites.push(result.link + ' (failed)');
            return [];
          }
        });

        const batchResults = await Promise.all(batchPromises);
        batchResults.forEach(emails => allEmails.push(...emails));
        
        // Small delay between batches to be respectful to servers
        if (i + batchSize < urlsToProcess.length) {
          await new Promise(resolve => setTimeout(resolve, 1000));
        }
      }
      
      // Step 3: Also extract emails from search snippets as backup
      const snippetEmails = this.extractEmailsFromSnippets(searchResults);
      allEmails.push(...snippetEmails);
      
      // Final deduplication and filtering
      const uniqueEmails = [...new Set(allEmails)];
      console.log(`🎯 ADVANCED extraction completed: ${uniqueEmails.length} unique emails for ${companyName}`);

      return {
        success: true,
        emails: uniqueEmails,
        visitedWebsites,
      };
    } catch (error) {
      console.error(`💥 Error in advanced extraction for ${companyName}:`, error);
      return {
        success: false,
        emails: [],
        visitedWebsites: [],
        error: error instanceof Error ? error.message : 'Unknown error',
      };
    }
  }
}