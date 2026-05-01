using System;
using DAL;

namespace TestSubscriptionConsoleApp
{
    internal class Program
    {
        static void Main(string[] args)
        {
            Console.Write("Enter your Token: ");
            string token = Console.ReadLine();

            var repo = new UserSubscriptionDAL("Server = localhost; Database = GrafixyDB; User Id = sa; Password = sa123456; Encrypt = False; TrustServerCertificate = True; Connection Timeout = 30;");
            bool isSubscribed = repo.IsUserSubscribed(token);

            Console.WriteLine(isSubscribed
                ? "✅ User is subscribed."
                : "❌ User is not subscribed or token is invalid.");

            Console.WriteLine("\nPress any key to exit...");
            Console.ReadKey();
        }
    }
}
