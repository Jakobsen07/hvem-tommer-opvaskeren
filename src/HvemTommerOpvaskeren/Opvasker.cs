using System.Globalization;

namespace HvemTommerOpvaskeren;

// Reglen for hvem der tømmer opvaskeren.
//
// Ulige ISO-uge: Magnus har mandag, onsdag, fredag og søndag.
//                Malthe har tirsdag, torsdag og lørdag.
// Lige ISO-uge:  de bytter.
//
// Over to uger får de syv dage hver. Søndag skifter derfor dreng.
public static class Opvasker
{
    public const string Magnus = "Magnus";
    public const string Malthe = "Malthe";

    // ISO-uge: ugen starter mandag. Uge 1 har årets første torsdag.
    public static int Ugenummer(DateOnly dato)
    {
        DateTime tidspunkt = dato.ToDateTime(TimeOnly.MinValue);
        return ISOWeek.GetWeekOfYear(tidspunkt);
    }

    public static string WhoEmpties(DateOnly dato)
    {
        bool uligeUge = Ugenummer(dato) % 2 == 1;
        bool magnusHarDagenIUligeUge = ErMagnusDag(dato.DayOfWeek);

        if (uligeUge)
        {
            return magnusHarDagenIUligeUge ? Magnus : Malthe;
        }

        // Lige uge: Magnus og Malthe bytter dage.
        return magnusHarDagenIUligeUge ? Malthe : Magnus;
    }

    // Dagene efter fra, uden dagen selv.
    public static List<DagVagt> NaesteDage(DateOnly fra, int antal = 7)
    {
        if (antal < 1)
        {
            throw new ArgumentOutOfRangeException(nameof(antal), "Antal dage skal være mindst 1.");
        }

        var dage = new List<DagVagt>();
        for (int i = 1; i <= antal; i++)
        {
            DateOnly dato = fra.AddDays(i);
            dage.Add(new DagVagt(dato, WhoEmpties(dato)));
        }

        return dage;
    }

    // Magnus' dage i en ulige uge.
    static bool ErMagnusDag(DayOfWeek ugedag)
    {
        return ugedag == DayOfWeek.Monday
            || ugedag == DayOfWeek.Wednesday
            || ugedag == DayOfWeek.Friday
            || ugedag == DayOfWeek.Sunday;
    }
}
