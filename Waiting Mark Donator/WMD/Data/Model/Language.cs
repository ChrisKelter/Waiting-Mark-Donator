using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace WMD.Data.Model;

public class Language
{
    [Key] public string Code { get; set; } = default!;
}

public class Translatable
{
    [DatabaseGenerated(DatabaseGeneratedOption.Identity), Key]
    public Guid Id { get; set; }

    public ISet<Translation> Translations { get; set; } = default!;

    public Dictionary<string, string> ToDictionary() =>
        Translations.ToDictionary(t => t.Language.Code, t => t.Text);

    public static Translatable FromDictionary(Dictionary<string, string> dictionary) => new()
    {
        Translations = dictionary
            .Select(Translation.FromEntry)
            .ToHashSet()
    };
}

public class Translation
{
    [DatabaseGenerated(DatabaseGeneratedOption.Identity), Key]
    public Guid Id { get; set; }

    public Language Language { get; set; } = default!;
    public string Text { get; set; } = default!;

    public static Translation FromEntry(KeyValuePair<string, string> entry) => new()
    {
        Language = new Language { Code = entry.Key },
        Text = entry.Value
    };
}