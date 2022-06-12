using System;
using System.IO;
using System.Linq;

namespace Test;

public static class Util
{
    private const string MainProjectMainSolutionFile = "Waiting Mark Donator.sln";

    public static string ClientAppPath()
    {
        var currentDir = AppContext.BaseDirectory;
        var parentDir = Directory.GetParent(currentDir);
        while (parentDir is not null && parentDir.Exists &&
               parentDir.GetFiles().All(f => f.Name != MainProjectMainSolutionFile))
        {
            parentDir = parentDir.Parent;
        }

        if (parentDir is not null && parentDir.GetFiles().Any(f => f.Name == MainProjectMainSolutionFile))
        {
            return parentDir.FullName + Path.DirectorySeparatorChar + "WMD" + Path.DirectorySeparatorChar + "ClientApp";
        }

        throw new FileNotFoundException("could not find ClientApp directory");
    }
}